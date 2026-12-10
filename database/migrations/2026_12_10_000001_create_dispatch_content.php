<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
return new class extends Migration {
 public function up(): void {
  Schema::table('users', fn(Blueprint $t) => $t->string('role')->default('driver'));
  Schema::create('services', function(Blueprint $t){$t->id();$t->string('slug')->unique();$t->string('equipment');$t->string('title');$t->string('h1');$t->text('answer_sentence');$t->string('meta_title');$t->text('meta_description');$t->json('body');$t->timestamps();});
  Schema::create('markets', function(Blueprint $t){$t->id();$t->string('slug')->unique();$t->string('city');$t->string('state',2);$t->string('title');$t->string('h1');$t->text('intro');$t->json('highways');$t->json('freight_types');$t->json('nearby_market_ids')->nullable();$t->json('body');$t->string('meta_title');$t->text('meta_description');$t->timestamps();});
  Schema::create('lanes',function(Blueprint $t){$t->id();$t->string('slug')->unique();$t->foreignId('from_market_id')->constrained('markets');$t->foreignId('to_market_id')->constrained('markets');$t->unsignedInteger('miles');$t->json('highways');$t->text('intro');$t->timestamps();});
  Schema::create('posts',function(Blueprint $t){$t->id();$t->string('slug')->unique();$t->string('title');$t->text('excerpt');$t->json('body');$t->foreignId('author_id')->nullable()->constrained('users')->nullOnDelete();$t->string('author_name');$t->string('author_role');$t->json('howto_steps');$t->timestamp('published_at')->nullable();$t->string('meta_title');$t->text('meta_description');$t->timestamps();});
  Schema::create('faqs',function(Blueprint $t){$t->id();$t->morphs('faqable');$t->text('question');$t->text('answer');$t->unsignedInteger('sort')->default(0);$t->timestamps();});
  Schema::create('settings',function(Blueprint $t){$t->id();$t->string('key')->unique();$t->longText('value');$t->timestamps();});
  Schema::create('leads',function(Blueprint $t){$t->id();foreach(['name','phone','email','mc_number','home_base','empty_city','equipment','trucks','contact_pref','source_page','utm_source','utm_medium','utm_campaign','utm_term','utm_content'] as $c){$t->string($c)->nullable();}$t->string('status')->default('new');$t->timestamps();});
 }
 public function down():void {foreach(['leads','settings','faqs','posts','lanes','markets','services'] as $table) Schema::dropIfExists($table);Schema::table('users',fn(Blueprint $t)=>$t->dropColumn('role'));}
};
