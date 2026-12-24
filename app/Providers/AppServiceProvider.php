<?php

namespace App\Providers;

use Illuminate\Support\Facades\URL;
use Illuminate\Support\Facades\Vite;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        // Force HTTPS in production or when behind an HTTPS-terminating reverse proxy.
        // Keep local/testing HTTP intact for php artisan serve and .test domains.
        if (
            $this->app->environment('production')
            || (! $this->app->runningInConsole() && request()->header('X-Forwarded-Proto') === 'https')
        ) {
            URL::forceScheme('https');
        }

        // Emit root-relative Vite asset paths (/build/...) when no ASSET_URL is configured
        // so both http://127.0.0.1:8000 and http://fadel-portfolio.test serve assets identically.
        if (! config('app.asset_url')) {
            Vite::createAssetPathsUsing(fn (string $path) => '/'.ltrim($path, '/'));
        }
    }
}
