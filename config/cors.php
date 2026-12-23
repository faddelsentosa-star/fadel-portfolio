<?php

$configuredOrigins = array_filter(array_map(
    'trim',
    array_merge(
        [env('FRONTEND_URL', 'http://fadel-portfolio.test')],
        explode(',', (string) env(
            'CORS_ALLOWED_ORIGINS',
            'http://fadel-portfolio.test,http://127.0.0.1:8000,http://localhost:8000,http://127.0.0.1:5173,http://localhost:5173'
        ))
    )
));

return [

    'paths' => ['api/*', 'sanctum/csrf-cookie'],

    'allowed_methods' => ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],

    'allowed_origins' => array_values(array_unique($configuredOrigins)),

    'allowed_origins_patterns' => [],

    'allowed_headers' => [
        'Content-Type',
        'Accept',
        'Authorization',
        'X-Requested-With',
        'X-CSRF-TOKEN',
    ],

    'exposed_headers' => [
        'Retry-After',
        'X-RateLimit-Limit',
        'X-RateLimit-Remaining',
    ],

    'max_age' => 3600,

    'supports_credentials' => true,

];
