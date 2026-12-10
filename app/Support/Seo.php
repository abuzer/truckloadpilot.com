<?php

namespace App\Support;

use Spatie\SchemaOrg\Schema;

class Seo
{
    public static function make(string $title, string $description, string $path, array $settings, array $faqs = [], ?string $type = null, ?object $record = null): array
    {
        $settings = SiteContent::normalizeSettings($settings);
        $base = rtrim(config('app.url'), '/');
        $url = $base.$path;
        $business = Schema::professionalService()->name('TruckLoad Pilot')->identifier($base.'/#biz')->url($base.'/')->telephone($settings['phone_uri'])->email($settings['email'])->openingHours($settings['opening_hours'])->areaServed('US')->description('AI-assisted truck dispatch and load management for U.S. owner-operators and small fleets.')->toArray();
        $graph = [$business];
        if ($path !== '/') {
            $crumbs = [Schema::listItem()->position(1)->name('Home')->item($base.'/')];
            $parent = match ($type) {
                'service' => ['Dispatch services', '/dispatch-services'],'market' => ['Freight markets', '/loads'],'post' => ['Guides', '/blog'],default => null
            };
            if ($parent) {
                $crumbs[] = Schema::listItem()->position(2)->name($parent[0])->item($base.$parent[1]);
            }
            $crumbs[] = Schema::listItem()->position(count($crumbs) + 1)->name($record?->title ?? 'Contact')->item($url);
            $graph[] = Schema::breadcrumbList()->itemListElement($crumbs)->toArray();
            $graph[] = Schema::webPage()->name($title)->description($description)->url($url)->toArray();
        }
        if ($faqs) {
            $graph[] = Schema::fAQPage()->mainEntity(array_map(fn ($f) => Schema::question()->name($f['q'])->acceptedAnswer(Schema::answer()->text($f['a'])), $faqs))->toArray();
        }
        if (in_array($type, ['service', 'market', 'lane', 'landing'])) {
            $graph[] = Schema::service()->name($record->title ?? $title)->serviceType('Truck dispatch service')->provider(Schema::professionalService()->name('TruckLoad Pilot')->url($base.'/'))->areaServed($type === 'market' ? $record->city.', '.$record->state : 'US')->url($url)->toArray();
        }
        if ($type === 'post') {
            $graph[] = Schema::article()->headline($record->title)->description($description)->datePublished($record->published_at->toIso8601String())->dateModified($record->updated_at->toIso8601String())->author(Schema::organization()->name($record->author_name))->publisher(Schema::organization()->name('TruckLoad Pilot'))->mainEntityOfPage($url)->toArray();
            $graph[] = Schema::howTo()->name($record->title)->step(array_map(fn ($s) => Schema::howToStep()->name($s['name'])->text($s['text']), $record->howto_steps))->toArray();
        }

        return ['title' => $title, 'description' => $description, 'canonical' => $url, 'jsonLd' => json_encode(['@context' => 'https://schema.org', '@graph' => $graph], JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT | JSON_UNESCAPED_SLASHES | JSON_THROW_ON_ERROR)];
    }
}
