<?php

namespace Database\Seeders;

use App\Models\LandingPage;
use App\Models\Market;
use App\Models\Service;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class SeoExpansionSeeder extends Seeder
{
    public function run(): void
    {
        DB::transaction(function () {
            foreach (['services' => Service::class, 'markets' => Market::class, 'landings' => LandingPage::class] as $kind => $model) {
                $records = json_decode(file_get_contents(database_path("content/seo/$kind.json")), true, 512, JSON_THROW_ON_ERROR);
                foreach ($records as $record) {
                    $faqs = $record['faqs'] ?? $record['body']['faqs'] ?? [];
                    // Publication is an explicit editorial release, not a city/equipment Cartesian product.
                    Validator::make([...$record, 'faqs' => $faqs], [
                        'slug' => 'required|regex:/^[a-z0-9]+(?:-[a-z0-9]+)*$/', 'meta_title' => 'required|string|max:60',
                        'meta_description' => 'required|string|max:155', 'faqs' => 'required|array|min:4',
                        'faqs.*.q' => 'required|string|distinct', 'faqs.*.a' => 'required|string|min:30',
                        ...($kind === 'services' ? ['body.included' => 'required|array|min:6', 'body.checklist' => 'required|array|min:4'] : []),
                        ...($kind === 'landings' ? ['body.blocks' => 'required|array|min:4', 'body.checklist' => 'required|array|min:4'] : []),
                        ...($kind === 'markets' ? ['body.planning' => 'required|array|min:3', 'body.sources' => 'required|array|min:1', 'body.sources.*.url' => 'required|url:https'] : []),
                    ])->validate();
                    unset($record['faqs']);
                    $entry = $model::firstOrCreate(['slug' => $record['slug']], [...$record, 'is_published' => true]);
                    // Preserve edited content and publication decisions on subsequent seed runs.
                    if ($entry->wasRecentlyCreated) {
                        foreach ($faqs as $i => $faq) {
                            $entry->faqs()->create(['question' => $faq['q'], 'answer' => $faq['a'], 'sort' => $i]);
                        }
                    }
                }
            }
        });
    }
}
