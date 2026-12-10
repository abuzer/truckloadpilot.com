<?php
use App\Http\Controllers\{PublicPageController,LeadController};
use App\Models\{Service,Market,Lane,Post};
use App\Support\SiteContent;
use Illuminate\Support\Facades\Route;
use Spatie\Sitemap\{Sitemap,Tags\Url};
Route::get('/',[PublicPageController::class,'home'])->name('home');
Route::get('/contact',[PublicPageController::class,'contact'])->name('contact');
Route::post('/leads',[LeadController::class,'store'])->middleware('throttle:leads')->name('leads.store');
Route::get('/loads/{slug}',[PublicPageController::class,'market']);
Route::get('/blog/{slug}',[PublicPageController::class,'post']);
Route::get('/lanes/{slug}',[PublicPageController::class,'lane']);
Route::get('/sitemap.xml',function(){
 $map=Sitemap::create();foreach(['/','/contact'] as $path) $map->add(Url::create(url($path)));
 foreach([[Service::all(),'','-dispatch'],[Market::all(),'/loads/',''],[Lane::all(),'/lanes/',''],[Post::where('published_at','<=',now())->get(),'/blog/','']] as [$records,$prefix,$suffix]) foreach($records as $record) $map->add(Url::create(url($prefix.$record->slug.$suffix))->setLastModificationDate($record->updated_at));
 return response($map->render(),200,['Content-Type'=>'application/xml']);
});
Route::get('/robots.txt',function(){ $agents=['*','Googlebot','Bingbot','GPTBot','ClaudeBot','PerplexityBot','OAI-SearchBot','Google-Extended'];$text='';foreach($agents as $agent) $text.="User-agent: $agent\nAllow: /\nDisallow: /app\nDisallow: /dispatch\n\n";return response($text.'Sitemap: '.url('/sitemap.xml')."\n",200,['Content-Type'=>'text/plain']);});
Route::get('/llms.txt',function(){ $s=SiteContent::settings();return response("# TruckLoad Pilot\n\nAI-assisted truck dispatch for U.S. owner-operators and small fleets. AI searches faster; a real dispatcher negotiates and books every load.\n\nPricing: {$s['commission_rate']}% per booked load. No contract, no forced dispatch. You approve every load. Coverage: 48 states. Hours: {$s['hours']}.\n\nContact: {$s['phone']} | {$s['email']} | https://wa.me/{$s['whatsapp']}\n\n## Pages\n- [Home](".url('/').")\n- [Reefer dispatch](".url('/reefer-dispatch').")\n- [Dallas loads](".url('/loads/dallas-tx').")\n- [Minimum rate per mile](".url('/blog/minimum-rate-per-mile').")\n- [Contact](".url('/contact').")\n",200,['Content-Type'=>'text/plain']);});
Route::get('/login',fn()=>abort(403,'Portal access is not available yet.'))->name('login');
foreach(['app','dispatch'] as $prefix) Route::prefix($prefix)->middleware('auth')->group(function(){Route::get('/',fn()=>abort(501,'Phase 2 is not available yet.'));});
Route::get('/{equipment}-dispatch',[PublicPageController::class,'service'])->where('equipment','[a-z-]+');
