<?php

use App\Http\Middleware\CanonicalPath;
use App\Models\Setting;
use Database\Seeders\DatabaseSeeder;
use Illuminate\Http\Request;

beforeEach(function () {
    $this->seed(DatabaseSeeder::class);
});
function publicDocument(string $html): DOMXPath
{
    $doc = new DOMDocument;
    @$doc->loadHTML('<?xml encoding="UTF-8">'.$html);

    return new DOMXPath($doc);
}
it('server renders H1, body copy and JSON-LD in actual HTML', function ($path, $h1, $copy, $types) {
    $response = $this->get($path)->assertOk();
    $xpath = publicDocument($response->getContent());
    expect($xpath->query('//h1')->length)->toBe(1);
    expect($xpath->evaluate('string(//h1)'))->toBe($h1);
    expect($xpath->evaluate('string(//main)'))->toContain($copy);
    $schema = json_decode($xpath->evaluate('string(//script[@type="application/ld+json"])'), true, 512, JSON_THROW_ON_ERROR);
    foreach ($types as $type) {
        expect(array_column($schema['@graph'], '@type'))->toContain($type);
    }
    expect($xpath->query('//head/title')->length)->toBe(1);
    expect($xpath->evaluate('string(//link[@rel="canonical"]/@href)'))->toBe(rtrim(config('app.url'), '/').$path);
    expect($xpath->query('//main//a')->length)->toBeGreaterThanOrEqual(3);
})->with([
    ['/', "Empty truck? Tell us where. We'll find the load.", 'We use AI to scan load boards', ['ProfessionalService', 'FAQPage']],
    ['/reefer-dispatch', 'Reefer dispatch service for owner-operators', 'Refrigerated load search', ['ProfessionalService', 'BreadcrumbList', 'Service', 'FAQPage']],
    ['/loads/dallas-tx', 'Truck loads from Dallas, TX', 'I-35', ['ProfessionalService', 'BreadcrumbList', 'Service', 'FAQPage']],
    ['/blog/minimum-rate-per-mile', 'How to calculate your minimum rate per mile', 'Fixed costs are what you pay', ['ProfessionalService', 'BreadcrumbList', 'Article', 'HowTo']],
    ['/contact', 'Talk to a dispatcher. Real people, 24/7.', 'Certificate of insurance', ['ProfessionalService', 'BreadcrumbList']],
]);
it('uses changed settings in visible text and structured data', function () {
    Setting::where('key', 'commission_rate')->update(['value' => '9']);
    Setting::where('key', 'phone')->update(['value' => '(212) 555-0100']);
    Setting::where('key', 'phone_uri')->update(['value' => '+12125550100']);
    $xpath = publicDocument($this->get('/')->assertOk()->getContent());
    expect($xpath->evaluate('string(//main)'))->toContain('9%');
    expect($xpath->evaluate('string(//body)'))->toContain('(212) 555-0100');
    expect($xpath->evaluate('string(//script[@type="application/ld+json"])'))->toContain('+12125550100');
});
it('publishes discovery endpoints', function () {
    $xml = $this->get('/sitemap.xml')->assertOk()->getContent();
    foreach (['/reefer-dispatch', '/loads/dallas-tx', '/blog/minimum-rate-per-mile', '/contact'] as $path) {
        expect($xml)->toContain($path);
    }
    expect($xml)->toContain('lastmod');
    $robots = $this->get('/robots.txt')->assertOk()->getContent();
    foreach (['GPTBot', 'ClaudeBot', 'PerplexityBot', 'OAI-SearchBot', 'Google-Extended'] as $bot) {
        expect($robots)->toContain('User-agent: '.$bot);
    }
    $this->get('/llms.txt')->assertOk()->assertSee('8% per booked load');
});
it('redirects trailing slashes and protects phase two', function () {
    // Laravel's test URL builder strips trailing slashes, so exercise the middleware with an unmodified request.
    $redirect = (new CanonicalPath)->handle(Request::create('/contact/'), fn () => response('unexpected'));
    expect($redirect->getStatusCode())->toBe(301);
    expect($redirect->getTargetUrl())->toEndWith('/contact');
    $this->withServerVariables([])->get('/app')->assertRedirect('/login');
    $this->get('/dispatch')->assertRedirect('/login');
    $this->get('/blog/not-published')->assertNotFound();
    $this->get('/unknown-dispatch')->assertNotFound();
});
it('safely encodes JSON-LD content', function () {
    Setting::where('key', 'email')->update(['value' => '</script><script>alert(1)</script>']);
    $html = $this->get('/')->assertOk()->getContent();
    $xpath = publicDocument($html);
    $json = $xpath->evaluate('string(//script[@type="application/ld+json"])');
    expect(json_decode($json, true)['@graph'][0]['email'])->toBe('</script><script>alert(1)</script>');
    expect($json)->not->toContain('</script>');
});
