<?php

namespace App\Providers;

use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Schema;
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

        // One-shot opt-in bootstrap migration & idempotent seeding for managed edge runtimes
        // where external DB reveal/SSH is restricted. Disabled by default.
        if (
            $this->app->environment('production')
            && ! $this->app->runningInConsole()
            && filter_var(env('AUTO_MIGRATE_ONCE', false), FILTER_VALIDATE_BOOLEAN)
        ) {
            $lockFile = rtrim(sys_get_temp_dir(), '/\\').DIRECTORY_SEPARATOR.'fadel_edge_bootstrap.lock';
            if (! is_file($lockFile)) {
                try {
                    Artisan::call('migrate', ['--force' => true]);
                    if (Schema::hasTable('projects') && \App\Models\Project::query()->count() === 0) {
                        Artisan::call('db:seed', ['--force' => true]);
                    } elseif (Schema::hasTable('users') && \App\Models\User::query()->count() === 0) {
                        Artisan::call('db:seed', ['--force' => true]);
                    }
                    @file_put_contents($lockFile, (string) time());
                    Log::info('Edge one-shot migrate/seed completed successfully.');
                } catch (\Throwable $e) {
                    Log::error('Edge one-shot migrate/seed failed.', ['error' => $e->getMessage()]);
                }
            }
        }
    }
}
