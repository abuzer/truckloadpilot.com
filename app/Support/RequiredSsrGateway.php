<?php

namespace App\Support;

use Inertia\Ssr\HttpGateway;
use Inertia\Ssr\Response;

class RequiredSsrGateway extends HttpGateway
{
    public function dispatch(array $page): ?Response
    {
        $response = parent::dispatch($page);
        abort_if($response === null, 503, 'The page renderer is temporarily unavailable. Please try again shortly.');

        return $response;
    }
}
