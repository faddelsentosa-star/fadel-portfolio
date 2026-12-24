<?php

namespace App\Http\Middleware;

use App\Services\ProfilePhotoService;
use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    protected $rootView = 'app';

    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    public function share(Request $request): array
    {
        $user = $request->user();
        $photoInfo = app(ProfilePhotoService::class)->resolveInfo();

        return [
            ...parent::share($request),
            'auth' => [
                'user' => $user ? [
                    'id' => $user->id,
                    'name' => $user->name,
                    'email' => $user->email,
                ] : null,
            ],
            'profile' => [
                'avatar_url' => $photoInfo['avatar_url'],
                'avatar_source' => $photoInfo['avatar_source'],
            ],
            'flash' => [
                'success' => fn () => $request->session()->get('success'),
                'error' => fn () => $request->session()->get('error'),
            ],
            'routePath' => fn () => '/'.ltrim($request->path(), '/'),
            'owner' => config('portfolio.owner'),
        ];
    }
}
