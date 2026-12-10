<?php

return [
    // Database settings override these bootstrap values. Keep env access here for config caching.
    'defaults' => [
        'phone' => env('DISPATCH_PHONE', '(000) 000-0000'),
        'phone_uri' => env('DISPATCH_PHONE_URI'),
        'whatsapp' => env('DISPATCH_WHATSAPP'),
        'email' => env('DISPATCH_EMAIL', 'dispatch@truckloadpilot.com'),
        'commission_rate' => '8',
        'hours' => '24 hours, 7 days a week',
        'opening_hours' => 'Mo-Su 00:00-23:59',
        'office_hours' => 'Mon–Fri, 8am–6pm CT',
        'google_verification' => '',
        'bing_verification' => '',
    ],
];
