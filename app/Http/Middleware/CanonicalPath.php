<?php
namespace App\Http\Middleware;
use Closure;
use Illuminate\Http\Request;
class CanonicalPath {
 public function handle(Request $request,Closure $next) { $path=$request->getPathInfo();if($request->isMethod('GET')&&$path!=='/'&&str_ends_with($path,'/')) return redirect(rtrim($path,'/').($request->getQueryString()?'?'.$request->getQueryString():''),301);return $next($request);}
}
