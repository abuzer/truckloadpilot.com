<?php

namespace App\Http\Controllers;

use App\Models\Lane;
use App\Models\Market;
use App\Models\Post;
use App\Models\Service;
use App\Models\Setting;
use App\Support\Seo;
use App\Support\SiteContent;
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
            $content['record'] = $record->only(['title', 'h1', 'answer_sentence', 'intro', 'excerpt', 'author_name', 'author_role', 'updated_at']);
        }
        $title = $record?->meta_title ?? ($key === 'home' ? 'AI Truck Dispatch for Owner-Operators | TruckLoad Pilot' : 'Contact a Truck Dispatcher 24/7 | TruckLoad Pilot');
        $description = $record?->meta_description ?? ($key === 'home' ? 'We find, negotiate and book loads for owner-operators. AI searches faster; a real dispatcher books every load. Flat commission, no contract.' : 'Call, text or WhatsApp a real truck dispatcher, 24/7. Request a callback for load search, rate negotiation and weekly dispatch planning.');

        return Inertia::render($component, ['content' => $content, 'seo' => Seo::make($title, $description, request()->getPathInfo(), $settings, $content['faqs'], $key, $record)]);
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
        return $this->page('Service/Show', 'service', Service::where('slug', $equipment)->firstOrFail());
    }

    public function market(string $slug)
    {
        return $this->page('Market/Show', 'market', Market::where('slug', $slug)->firstOrFail());
    }

    public function post(string $slug)
    {
        return $this->page('Blog/Show', 'post', Post::where('slug', $slug)->where('published_at', '<=', now())->firstOrFail());
    }

    public function lane(string $slug)
    {
        $lane = Lane::with(['fromMarket', 'toMarket'])->where('slug', $slug)->firstOrFail();
        $settings = SiteContent::settings();
        $title = $lane->fromMarket->city.' to '.$lane->toMarket->city.' truck loads';

        return Inertia::render('Lane', ['lane' => $lane, 'seo' => Seo::make($title.' | TruckLoad Pilot', $lane->intro, request()->getPathInfo(), $settings, [], 'lane', $lane)]);
    }
}
