<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Illuminate\Support\Facades\Hash;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    /** @use HasFactory<\Database\Factories\UserFactory> */
    use HasApiTokens, HasFactory, Notifiable;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'name',
        'email',
        'avatar_path',
        'password',
        'mfa_mode',
        'security_pin_hash',
        'totp_secret',
        'totp_enabled_at',
        'mfa_recovery_codes',
    ];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var list<string>
     */
    protected $hidden = [
        'password',
        'remember_token',
        'security_pin_hash',
        'totp_secret',
        'mfa_recovery_codes',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
            'totp_secret' => 'encrypted',
            'totp_enabled_at' => 'datetime',
            'mfa_recovery_codes' => 'encrypted:array',
        ];
    }

    public function loginOtps(): HasMany
    {
        return $this->hasMany(AdminLoginOtp::class);
    }

    public function hasTotpEnabled(): bool
    {
        return ! empty($this->totp_secret) && $this->totp_enabled_at !== null;
    }

    public function isUsingDefaultPin(): bool
    {
        if (empty($this->security_pin_hash)) {
            return true;
        }

        $defaultPin = (string) config('portfolio.admin.security_pin', '202601');

        return Hash::check($defaultPin, $this->security_pin_hash);
    }
}
