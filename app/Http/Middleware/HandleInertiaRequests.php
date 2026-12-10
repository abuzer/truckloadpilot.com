<?php

namespace App\Http\Middleware;

use App\Support\SiteContent;
use App\Support\SitePages;
use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    protected $rootView = 'app';

    public function share(Request $request): array
    {
        return [...parent::share($request), 'settings' => fn () => SiteContent::settings(), 'navigation' => fn () => SitePages::all(), 'flash' => ['success' => fn () => $request->session()->get('success')]];
    }
}
