<?php

namespace App\Support;

use App\Models\Lane;
use App\Models\Market;
use App\Models\Post;
use App\Models\Service;
use App\Models\Setting;

class SiteContent
{
    public static function settings(): array
    {
        return Setting::whereNotIn('key', ['home_content', 'contact_content'])->pluck('value', 'key')->all();
    }

    public static function resolve(mixed $value, array $settings): mixed
    {
        if (is_array($value)) {
            $resolved = array_map(fn ($v) => self::resolve($v, $settings), $value);
            if (isset($resolved['href']) && str_starts_with($resolved['href'], '/')) {
                $resolved['href'] = self::publishedLink($resolved['href']);
            }

            return $resolved;
        }
        if (! is_string($value)) {
            return $value;
        }
        foreach ($settings as $key => $setting) {
            $value = str_replace('{{'.$key.'}}', $setting, $value);
        }

        return $value;
    }

    public static function publishedLink(string $href): string
    {
        $paths = request()->attributes->get('published_paths');
        if ($paths === null) {
            $paths = ['/', '/contact'];
            foreach (Service::pluck('slug') as $slug) {
                $paths[] = '/'.$slug.'-dispatch';
            }
            foreach (Market::pluck('slug') as $slug) {
                $paths[] = '/loads/'.$slug;
            }
            foreach (Lane::pluck('slug') as $slug) {
                $paths[] = '/lanes/'.$slug;
            }
            foreach (Post::where('published_at', '<=', now())->pluck('slug') as $slug) {
                $paths[] = '/blog/'.$slug;
            }
            request()->attributes->set('published_paths', $paths);
        }

        return in_array(parse_url($href, PHP_URL_PATH), $paths, true) ? $href : '/contact?interest='.rawurlencode($href);
    }

    public static function settingContent(string $key): array
    {
        return json_decode(Setting::where('key', $key.'_content')->value('value') ?? '{}', true);
    }
}
