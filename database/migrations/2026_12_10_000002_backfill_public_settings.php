<?php

use App\Support\SiteContent;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        $existing = DB::table('settings')->whereNotIn('key', ['home_content', 'contact_content'])->pluck('value', 'key')->all();
        foreach (SiteContent::normalizeSettings($existing) as $key => $value) {
            // Preserve configured production values, including deliberately empty entries.
            DB::table('settings')->insertOrIgnore([
                'key' => $key, 'value' => $value, 'created_at' => now(), 'updated_at' => now(),
            ]);
        }
    }

    public function down(): void
    {
        // Data repair only: rolling back must not remove the site's contact settings.
    }
};
