<?php

namespace App\Console\Commands;

use App\Models\User;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Hash;

class AdminResetMfaCommand extends Command
{
    protected $signature = 'admin:reset-mfa {--email= : Email akun admin yang akan direset MFA-nya}';

    protected $description = 'Reset konfigurasi 2FA/3FA (TOTP, recovery codes, dan PIN ke default) untuk akun admin.';

    public function handle(): int
    {
        $email = (string) ($this->option('email') ?: config('portfolio.admin.email', 'faddelsentosa@gmail.com'));

        /** @var User|null $user */
        $user = User::where('email', $email)->first();

        if (! $user) {
            $this->error("Akun admin dengan email {$email} tidak ditemukan.");

            return self::FAILURE;
        }

        $defaultPin = (string) config('portfolio.admin.security_pin', '202601');

        $user->forceFill([
            'mfa_mode' => '3fa',
            'security_pin_hash' => Hash::make($defaultPin),
            'totp_secret' => null,
            'totp_enabled_at' => null,
            'mfa_recovery_codes' => null,
        ])->save();

        $user->loginOtps()->delete();

        $this->info("MFA untuk {$user->email} berhasil direset.");
        $this->line('• Mode login: 3fa (Password + Email OTP + Security PIN default)');
        $this->line('• Authenticator App (TOTP) & Recovery Codes telah dihapus.');
        $this->line('• Segera perbarui Security PIN melalui Dashboard Admin -> Keamanan & MFA.');

        return self::SUCCESS;
    }
}
