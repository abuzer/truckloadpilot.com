<?php

use App\Models\LandingPage;
use App\Models\Market;
use App\Models\Service;
use App\Models\Setting;
use App\Support\SitePages;
use Database\Seeders\DatabaseSeeder;
use Database\Seeders\SeoExpansionSeeder;

beforeEach(function () {
    $this->seed(DatabaseSeeder::class);
});

it('renders every published URL with a unique heading, metadata and schema', function () {
    $titles = [];
    $headings = [];
    $descriptions = [];
    foreach (SitePages::all() as $page) {
        $xpath = publicDocument($this->get($page['path'])->assertOk()->getContent());
        $h1 = $xpath->evaluate('string(//h1)');
        $title = $xpath->evaluate('string(//head/title)');
        $description = $xpath->evaluate('string(//meta[@name="description"]/@content)');
        expect($xpath->query('//h1')->length)->toBe(1);
        expect($xpath->evaluate('string(//main)'))->not->toContain('{{commission_rate}}', '{{phone}}');
        expect(mb_strlen($xpath->evaluate('string(//main)')))->toBeGreaterThan(200);
        expect($xpath->evaluate('string(//link[@rel="canonical"]/@href)'))->toBe(rtrim(config('app.url'), '/').$page['path']);
        expect($xpath->query('//main//a[starts-with(@href,"/")]')->length)->toBeGreaterThanOrEqual(3);
        expect($xpath->query('//details')->length)->toBe(0);
        expect($title)->not->toBeIn($titles);
        expect($h1)->not->toBeIn($headings);
        expect($description)->not->toBeIn($descriptions);
        expect(mb_strlen($title))->toBeLessThanOrEqual(60);
        expect(mb_strlen($description))->toBeLessThanOrEqual(155);
        $graph = json_decode($xpath->evaluate('string(//script[@type="application/ld+json"])'), true, 512, JSON_THROW_ON_ERROR)['@graph'];
        expect(array_column($graph, '@type'))->toContain('ProfessionalService');
        if (in_array($page['kind'], ['service', 'market', 'landing'])) {
            expect(array_column($graph, '@type'))->toContain('Service', 'FAQPage', 'BreadcrumbList');
            $faq = array_values(array_filter($graph, fn ($item) => $item['@type'] === 'FAQPage'))[0];
            expect(count($faq['mainEntity']))->toBeGreaterThanOrEqual(4);
            foreach ($faq['mainEntity'] as $question) {
                expect($xpath->evaluate('string(//main)'))->toContain($question['name'], $question['acceptedAnswer']['text']);
            }
        }
        if ($page['kind'] === 'hub') {
            expect(array_column($graph, '@type'))->toContain('CollectionPage');
        }
        $titles[] = $title;
        $headings[] = $h1;
        $descriptions[] = $description;
    }
    expect(count($titles))->toBe(21);
});

it('keeps drafts out of routes, directories and discovery endpoints', function () {
    Service::where('slug', 'dry-van')->update(['is_published' => false]);
    Market::where('slug', 'houston-tx')->update(['is_published' => false]);
    LandingPage::where('slug', 'pricing')->update(['is_published' => false]);
    foreach (['/dry-van-dispatch', '/loads/houston-tx', '/pricing'] as $path) {
        $this->get($path)->assertNotFound();
    }
    foreach (['/sitemap.xml', '/llms.txt'] as $endpoint) {
        $response = $this->get($endpoint)->assertOk();
        foreach (['/dry-van-dispatch', '/loads/houston-tx', '/pricing'] as $path) {
            $response->assertDontSee(url($path), false);
        }
    }
    $this->get('/dispatch-services')->assertOk()->assertDontSee('href="/dry-van-dispatch"', false);
    $this->get('/loads')->assertOk()->assertDontSee('href="/loads/houston-tx"', false);
});

it('preserves edited records and publication decisions when content is reseeded', function () {
    Service::where('slug', 'dry-van')->update(['title' => 'Edited service title', 'is_published' => false]);
    $count = Service::count();
    $faqCount = Service::where('slug', 'dry-van')->first()->faqs()->count();
    $this->seed(SeoExpansionSeeder::class);
    $service = Service::where('slug', 'dry-van')->first();
    expect($service->title)->toBe('Edited service title');
    expect($service->is_published)->toBeFalse();
    expect(Service::count())->toBe($count);
    expect($service->faqs()->count())->toBe($faqCount);
});

it('uses equipment-specific copy and preselects the service equipment in the lead form', function () {
    $xpath = publicDocument($this->get('/flatbed-dispatch')->assertOk()->getContent());
    expect($xpath->evaluate('string(//main)'))->toContain('Tarp requirements', 'Securement information')->not->toContain('Reefer dispatch', 'waiting on a cooler');
    expect($xpath->query('//select/option[@selected and text()="Flatbed"]')->length)->toBe(1);
});

it('calculates pricing examples from the configured commission', function () {
    Setting::where('key', 'commission_rate')->update(['value' => '9']);
    $xpath = publicDocument($this->get('/pricing')->assertOk()->getContent());
    expect($xpath->evaluate('string(//table)'))->toContain('$180', '$1,820', '9%');
});

it('keeps the public services index crawlable and publishes every approved page', function () {
    $robots = $this->get('/robots.txt')->assertOk()->getContent();
    expect($robots)->not->toContain("Disallow: /dispatch\n")->toContain('Disallow: /dispatch$', 'Disallow: /dispatch/');
    $sitemap = $this->get('/sitemap.xml')->assertOk()->getContent();
    $llms = $this->get('/llms.txt')->assertOk()->getContent();
    foreach (SitePages::all() as $page) {
        expect($sitemap)->toContain(url($page['path']));
        expect($llms)->toContain(url($page['path']));
    }
    $this->get('/loads/not-a-real-market')->assertNotFound();
    $this->get('/lanes/houston-to-anywhere')->assertNotFound();
});
