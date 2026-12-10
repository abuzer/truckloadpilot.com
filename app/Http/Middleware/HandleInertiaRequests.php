<?php
namespace App\Http\Middleware;
use Illuminate\Http\Request;
use Inertia\Middleware;
use App\Support\SiteContent;
class HandleInertiaRequests extends Middleware {
 protected $rootView='app';
 public function share(Request $request):array {return [...parent::share($request),'settings'=>fn()=>SiteContent::settings(),'flash'=>['success'=>fn()=>$request->session()->get('success')]];}
}
