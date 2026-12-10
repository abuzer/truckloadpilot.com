<?php

use Database\Seeders\SeoExpansionSeeder;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        foreach (['services', 'markets'] as $table) {
            Schema::table($table, fn (Blueprint $t) => $t->boolean('is_published')->default(false)->index());
            // Keep previously public records public; new records require explicit publication.
            DB::table($table)->update(['is_published' => true]);
        }
        Schema::create('landing_pages', function (Blueprint $t) {
            $t->id();
            $t->string('slug')->unique();
            $t->string('title');
            $t->string('h1');
            $t->text('answer_sentence');
            $t->string('meta_title');
            $t->text('meta_description');
            $t->json('body');
            $t->boolean('is_published')->default(false)->index();
            $t->timestamps();
        });
        app(SeoExpansionSeeder::class)->run();
    }

    public function down(): void
    {
        Schema::dropIfExists('landing_pages');
        foreach (['services', 'markets'] as $table) {
            Schema::table($table, fn (Blueprint $t) => $t->dropColumn('is_published'));
        }
    }
};
