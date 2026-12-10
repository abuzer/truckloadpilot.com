<?php

namespace App\Support;

use App\Models\Setting;

class SiteContent
{
    public static function settings(): array
    {
        return self::normalizeSettings(Setting::whereNotIn('key', ['home_content', 'contact_content'])->pluck('value', 'key')->all());
    }

    public static function normalizeSettings(array $settings): array
    {
        // Older databases may have only the display phone, or may not have been seeded yet.
        $defaults = config('site.defaults');
        if (! is_array($defaults)) {
            // Also support the brief deployment window before the config cache is rebuilt.
            $defaults = (require config_path('site.php'))['defaults'];
        }
        $values = array_replace($defaults, array_filter($settings, fn ($value) => $value !== null && trim((string) $value) !== ''));
        $digits = preg_replace('/\D/', '', (string) $values['phone']);
        if (strlen($digits) === 10) {
            $digits = '1'.$digits;
        }
        $values['phone_uri'] = $values['phone_uri'] ?: ($digits !== '' ? '+'.$digits : '');
        $values['whatsapp'] = $values['whatsapp'] ?: preg_replace('/\D/', '', $values['phone_uri']);

        return $values;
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
        $paths = array_column(SitePages::all(), 'path');

        return in_array(parse_url($href, PHP_URL_PATH), $paths, true) ? $href : '/contact?interest='.rawurlencode($href);
    }

    public static function settingContent(string $key): array
    {
        $stored = Setting::where('key', $key.'_content')->value('value');
        if ($stored !== null && trim($stored) !== '') {
            return json_decode($stored, true, 512, JSON_THROW_ON_ERROR);
        }

        return json_decode(file_get_contents(database_path('content/'.$key.'.json')), true, 512, JSON_THROW_ON_ERROR);
    }
}
