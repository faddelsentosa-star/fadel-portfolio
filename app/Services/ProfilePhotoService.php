<?php

namespace App\Services;

use App\Models\User;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;

class ProfilePhotoService
{
    private const STATIC_FALLBACKS = [
        'images/fadel-profile.jpg',
        'images/fadel-profile.jpeg',
        'images/fadel-profile.png',
        'images/fadel-profile.webp',
    ];

    public function getOwnerUser(): ?User
    {
        $adminEmail = (string) config('portfolio.admin.email', '');

        if ($adminEmail !== '') {
            $owner = User::where('email', $adminEmail)->first();
            if ($owner) {
                return $owner;
            }
        }

        return User::query()->whereNotNull('avatar_path')->first() ?? User::query()->first();
    }

    /**
     * @return array{avatar_url: string|null, avatar_source: 'upload'|'static'|'initials'}
     */
    public function resolveInfo(): array
    {
        $owner = $this->getOwnerUser();

        if ($owner && $owner->avatar_path && Storage::disk('public')->exists($owner->avatar_path)) {
            return [
                'avatar_url' => '/storage/'.ltrim($owner->avatar_path, '/'),
                'avatar_source' => 'upload',
            ];
        }

        foreach (self::STATIC_FALLBACKS as $relPath) {
            if (is_file(public_path($relPath))) {
                return [
                    'avatar_url' => '/'.$relPath,
                    'avatar_source' => 'static',
                ];
            }
        }

        return [
            'avatar_url' => null,
            'avatar_source' => 'initials',
        ];
    }

    public function getAvatarUrl(): ?string
    {
        return $this->resolveInfo()['avatar_url'];
    }

    /**
     * Return a base64 data URI from the local filesystem for safe offline DomPDF rendering.
     */
    public function getLocalDataUri(): ?string
    {
        $fullPath = null;
        $owner = $this->getOwnerUser();

        if ($owner && $owner->avatar_path && Storage::disk('public')->exists($owner->avatar_path)) {
            $fullPath = Storage::disk('public')->path($owner->avatar_path);
        } else {
            foreach (self::STATIC_FALLBACKS as $relPath) {
                $candidate = public_path($relPath);
                if (is_file($candidate)) {
                    $fullPath = $candidate;
                    break;
                }
            }
        }

        if (! $fullPath || ! is_file($fullPath) || ! is_readable($fullPath)) {
            return null;
        }

        $bytes = @file_get_contents($fullPath);
        if ($bytes === false || $bytes === '') {
            return null;
        }

        $ext = strtolower(pathinfo($fullPath, PATHINFO_EXTENSION));
        $mime = match ($ext) {
            'jpg', 'jpeg' => 'image/jpeg',
            'png' => 'image/png',
            'webp' => 'image/webp',
            default => 'application/octet-stream',
        };

        return "data:{$mime};base64,".base64_encode($bytes);
    }

    public function upload(User $user, UploadedFile $file): string
    {
        $oldPath = $user->avatar_path;
        $newPath = $file->store('profile', 'public');

        $user->update(['avatar_path' => $newPath]);

        if ($oldPath && $oldPath !== $newPath && Storage::disk('public')->exists($oldPath)) {
            Storage::disk('public')->delete($oldPath);
        }

        return $newPath;
    }

    public function reset(User $user): void
    {
        $oldPath = $user->avatar_path;
        $user->update(['avatar_path' => null]);

        if ($oldPath && Storage::disk('public')->exists($oldPath)) {
            Storage::disk('public')->delete($oldPath);
        }
    }
}
