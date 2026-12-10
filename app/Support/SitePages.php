<?php

namespace App\Support;

use App\Models\LandingPage;
use App\Models\Market;
use App\Models\Post;
use App\Models\Service;

class SitePages
{
    public static function all(): array
    {
        if (request()->attributes->has('public_catalogue')) {
            return request()->attributes->get('public_catalogue');
        }
        $items = [
            ['path' => '/', 'title' => 'Truck dispatch service', 'description' => 'Load search, broker negotiation and planning.', 'kind' => 'page'],
            ['path' => '/contact', 'title' => 'Contact dispatch', 'description' => 'Call, text or request a callback.', 'kind' => 'page'],
            ['path' => '/dispatch-services', 'title' => 'Truck dispatch services', 'description' => 'Compare dispatch support by trailer and operating needs.', 'kind' => 'hub'],
            ['path' => '/loads', 'title' => 'Freight markets', 'description' => 'Local freight planning and pickup considerations.', 'kind' => 'hub'],
            ['path' => '/blog', 'title' => 'Owner-operator guides', 'description' => 'Practical dispatch and operating guides.', 'kind' => 'hub'],
        ];
        foreach ([[Service::published()->get(), 'service', '/', '-dispatch'], [Market::published()->get(), 'market', '/loads/', ''], [Post::where('published_at', '<=', now())->get(), 'post', '/blog/', ''], [LandingPage::published()->get(), 'landing', '/', '']] as [$records,$kind,$prefix,$suffix]) {
            foreach ($records as $record) {
                $items[] = ['path' => $prefix.$record->slug.$suffix, 'title' => $record->title, 'description' => $record->meta_description, 'kind' => $kind, 'updated_at' => $record->updated_at->toIso8601String(), 'equipment' => $record->equipment, 'city' => $record->city];
            }
        }
        request()->attributes->set('public_catalogue', $items);

        return $items;
    }

    public static function ofKind(string $kind): array
    {
        return array_values(array_filter(self::all(), fn ($item) => $item['kind'] === $kind));
    }
}
