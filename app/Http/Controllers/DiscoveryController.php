<?php

namespace App\Http\Controllers;

use App\Support\SiteContent;
use App\Support\SitePages;
use Carbon\Carbon;
use Spatie\Sitemap\Sitemap;
use Spatie\Sitemap\Tags\Url;

class DiscoveryController extends Controller
{
    public function sitemap()
    {
        $sitemap = Sitemap::create();
        foreach (SitePages::all() as $page) {
            $url = Url::create(url($page['path']));
            if (! empty($page['updated_at'])) {
                $url->setLastModificationDate(Carbon::parse($page['updated_at']));
            }$sitemap->add($url);
        }

        return response($sitemap->render(), 200, ['Content-Type' => 'application/xml']);
    }

    public function robots()
    {
        $text = '';
        foreach (['*', 'Googlebot', 'Bingbot', 'GPTBot', 'ClaudeBot', 'PerplexityBot', 'OAI-SearchBot', 'Google-Extended'] as $agent) {
            // Exact dashboard root plus its children; /dispatch-services remains crawlable.
            $text .= "User-agent: $agent\nAllow: /\nDisallow: /app$\nDisallow: /app/\nDisallow: /dispatch$\nDisallow: /dispatch/\n\n";
        }

        return response($text.'Sitemap: '.url('/sitemap.xml')."\n", 200, ['Content-Type' => 'text/plain']);
    }

    public function llms()
    {
        $s = SiteContent::settings();
        $text = "# TruckLoad Pilot\n\nAI-assisted truck dispatch for U.S. owner-operators and small fleets. AI helps search; a real dispatcher negotiates and books.\n\nPricing: {$s['commission_rate']}% per booked load. No contract, no forced dispatch. You approve every load. Coverage: 48 states. Hours: {$s['hours']}.\n\nContact: {$s['phone']} | {$s['email']} | https://wa.me/{$s['whatsapp']}\n\nMarket pages explain planning and coverage. They are not live load listings or local offices.\n\n## Pages\n";
        foreach (SitePages::all() as $page) {
            $text .= '- ['.$page['title'].']('.url($page['path']).")\n";
        }

        return response($text, 200, ['Content-Type' => 'text/plain']);
    }
}
