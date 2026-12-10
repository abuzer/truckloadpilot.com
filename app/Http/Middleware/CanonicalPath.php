<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;

class CanonicalPath
{
    public function handle(Request $request, Closure $next)
    {
        $path = parse_url($request->getRequestUri(), PHP_URL_PATH);
        if (in_array($request->method(), ['GET', 'HEAD']) && $path !== '/' && str_ends_with($path, '/')) {
            return redirect(rtrim($path, '/').($request->getQueryString() ? '?'.$request->getQueryString() : ''), 301);
        }

return $next($request);
    }
}
