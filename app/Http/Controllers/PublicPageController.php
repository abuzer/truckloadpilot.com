<?php

namespace App\Http\Controllers;

use App\Models\LandingPage;
use App\Models\Lane;
use App\Models\Market;
use App\Models\Post;
use App\Models\Service;
use App\Models\Setting;
use App\Support\Seo;
use App\Support\SiteContent;
use App\Support\SitePages;
use Inertia\Inertia;

class PublicPageController extends Controller
{
    private function page(string $component, string $key, ?object $record = null)
    {
        $settings = SiteContent::settings();
        $content = SiteContent::resolve($record?->body ?? SiteContent::settingContent($key), $settings);
        $faqable = $record ?? Setting::where('key', $key.'_content')->first();
        $faqs = $faqable?->faqs()->get()->map(fn ($f) => ['q' => $f->question, 'a' => $f->answer])->all() ?? ($content['faqs'] ?? []);
        $content['faqs'] = SiteContent::resolve($faqs, $settings);
        if ($record) {
            $content['record'] = SiteContent::resolve($record->only(['title', 'h1', 'answer_sentence', 'intro', 'excerpt', 'author_name', 'author_role', 'updated_at', 'equipment', 'city', 'state', 'highways', 'freight_types']), $settings);
        }
        if ($key !== 'landing') {
            $content['related'] = array_values(array_filter(SitePages::ofKind($key), fn ($p) => $p['path'] !== request()->getPathInfo()));
        }
        if ($key === 'market') {
            $content['equipment'] = array_map(fn ($s) => ['name' => $s['equipment'], 'href' => $s['path']], SitePages::ofKind('service'));
            $content['nearby'] = array_map(fn ($m) => ['name' => $m['city'], 'href' => $m['path']], $content['related']);
        }
        $title = $record?->meta_title ?? ($key === 'home' ? 'Truck Dispatch for Owner-Operators | TruckLoad Pilot' : 'Contact a Truck Dispatcher 24/7 | TruckLoad Pilot');
        $description = $record?->meta_description ?? ($key === 'home' ? 'We find, negotiate and book loads for owner-operators. AI searches faster; a real dispatcher books every load. Flat commission, no contract.' : 'Call, text or WhatsApp a real truck dispatcher, 24/7. Request a callback for load search, rate negotiation and weekly dispatch planning.');

        return Inertia::render($component, ['content' => $content, 'seo' => Seo::make(SiteContent::resolve($title, $settings), SiteContent::resolve($description, $settings), request()->getPathInfo(), $settings, $content['faqs'], $key, $record)]);
    }

    public function home()
    {
        return $this->page('Home', 'home');
    }

    public function contact()
    {
        return $this->page('Contact', 'contact');
    }

    public function service(string $equipment)
    {
        return $this->page('Service/Show', 'service', Service::published()->where('slug', $equipment)->firstOrFail());
    }

    public function market(string $slug)
    {
        return $this->page('Market/Show', 'market', Market::published()->where('slug', $slug)->firstOrFail());
    }

    public function post(string $slug)
    {
        return $this->page('Blog/Show', 'post', Post::where('slug', $slug)->where('published_at', '<=', now())->firstOrFail());
    }

    public function landing(string $slug)
    {
        return $this->page('Landing', 'landing', LandingPage::published()->where('slug', $slug)->firstOrFail());
    }

    public function index(string $kind)
    {
        $copy = [
            'service' => ['Truck dispatch services', 'Truck dispatch services for the equipment you run', 'TruckLoad Pilot is a truck dispatch service that searches loads, negotiates broker offers and plans bookings around your equipment and operating preferences.'],
            'market' => ['Freight markets', 'Truck loads and dispatch planning by market', 'TruckLoad Pilot is a remote truck dispatch service helping carriers plan freight around local pickup areas, equipment requirements and their next destination.'],
            'post' => ['Owner-operator guides', 'Practical guides for owner-operators', 'TruckLoad Pilot’s guides explain load decisions and operating numbers so you can ask better questions before approving your next booking.'],
        ];
        [$title,$h1,$answer] = $copy[$kind];
        $settings = SiteContent::settings();
        $items = SiteContent::resolve(SitePages::ofKind($kind), $settings);
        $description = match ($kind) {
            'service' => 'Compare dry van, reefer, flatbed, power only, box truck and hotshot dispatch. Equipment requirements, fee information and visible FAQs.','market' => 'Freight-market guides for owner-operators: local pickup considerations, equipment fit and reload planning with dispatch support.','post' => 'Practical trucking and dispatch guides for owner-operators. Calculate a rate floor and evaluate the full cost of a load.'
        };
        $seo = Seo::make($title.' | TruckLoad Pilot', $description, request()->getPathInfo(), $settings, [], 'collection', (object) ['title' => $title]);
        $graph = json_decode($seo['jsonLd'], true);
        $graph['@graph'][] = ['@type' => 'CollectionPage', 'name' => $title, 'url' => $seo['canonical'], 'mainEntity' => ['@type' => 'ItemList', 'itemListElement' => array_map(fn ($i, $n) => ['@type' => 'ListItem', 'position' => $n + 1, 'name' => $i['title'], 'url' => rtrim(config('app.url'), '/').$i['path']], $items, array_keys($items))]];
        $seo['jsonLd'] = json_encode($graph, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT | JSON_UNESCAPED_SLASHES);

        return Inertia::render('Index', ['content' => ['record' => ['title' => $title, 'h1' => $h1, 'answer_sentence' => $answer], 'items' => $items, 'kind' => $kind], 'seo' => $seo]);
    }

    public function lane(string $slug)
    {
        $lane = Lane::with(['fromMarket', 'toMarket'])->where('slug', $slug)->firstOrFail();
        $settings = SiteContent::settings();
        $title = $lane->fromMarket->city.' to '.$lane->toMarket->city.' truck loads';

        return Inertia::render('Lane', ['lane' => $lane, 'seo' => Seo::make($title.' | TruckLoad Pilot', $lane->intro, request()->getPathInfo(), $settings, [], 'lane', $lane)]);
    }
}
