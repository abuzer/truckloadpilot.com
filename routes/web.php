<?php

use App\Http\Controllers\DiscoveryController;
use App\Http\Controllers\LeadController;
use App\Http\Controllers\PublicPageController;
use Illuminate\Support\Facades\Route;

Route::get('/', [PublicPageController::class, 'home'])->name('home');
Route::get('/contact', [PublicPageController::class, 'contact'])->name('contact');
Route::post('/leads', [LeadController::class, 'store'])->middleware('throttle:leads')->name('leads.store');
Route::get('/dispatch-services', [PublicPageController::class, 'index'])->defaults('kind', 'service');
Route::get('/loads', [PublicPageController::class, 'index'])->defaults('kind', 'market');
Route::get('/blog', [PublicPageController::class, 'index'])->defaults('kind', 'post');
foreach (['pricing', 'owner-operator-dispatch', 'small-fleet-dispatch', 'new-authority-dispatch'] as $slug) {
    Route::get('/'.$slug, [PublicPageController::class, 'landing'])->defaults('slug', $slug);
}
Route::get('/loads/{slug}', [PublicPageController::class, 'market']);
Route::get('/blog/{slug}', [PublicPageController::class, 'post']);
Route::get('/lanes/{slug}', [PublicPageController::class, 'lane']);
Route::get('/sitemap.xml', [DiscoveryController::class, 'sitemap']);
Route::get('/robots.txt', [DiscoveryController::class, 'robots']);
Route::get('/llms.txt', [DiscoveryController::class, 'llms']);
Route::get('/login', fn () => abort(403, 'Portal access is not available yet.'))->name('login');
foreach (['app', 'dispatch'] as $prefix) {
    Route::prefix($prefix)->middleware('auth')->group(function () {
        Route::get('/', fn () => abort(501, 'Phase 2 is not available yet.'));
    });
}
Route::get('/{equipment}-dispatch', [PublicPageController::class, 'service'])->where('equipment', '[a-z-]+');
