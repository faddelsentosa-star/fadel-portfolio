<?php

namespace App\Services;

use App\Mail\AdminLoginOtpMail;
use App\Models\AdminLoginOtp;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

class AdminMfaService
{
    public const OTP_TTL_MINUTES = 5;

    public const MAX_OTP_ATTEMPTS = 5;

    public const RESEND_COOLDOWN_SECONDS = 60;

    public const CHALLENGE_TTL_MINUTES = 10;

    public function __construct(
        private readonly TotpService $totpService,
    ) {}

    /**
     * @return array{otp: AdminLoginOtp, mail_sent: bool}
     */
    public function issueEmailOtp(User $user, ?string $ipAddress = null): array
    {
        // Invalidate previous unused OTPs for this user
        $user->loginOtps()
            ->whereNull('used_at')
            ->update(['used_at' => now()]);

        $code = str_pad((string) random_int(0, 999999), 6, '0', STR_PAD_LEFT);

        $record = $user->loginOtps()->create([
            'code_hash' => Hash::make($code),
            'attempts' => 0,
            'expires_at' => now()->addMinutes(self::OTP_TTL_MINUTES),
            'ip_address' => $ipAddress,
            'created_at' => now(),
        ]);

        $mailSent = $this->sendOtpMail($user, $code, $ipAddress);

        return [
            'otp' => $record,
            'mail_sent' => $mailSent,
        ];
    }

    /**
     * @return array{ok: bool, message?: string}
     */
    public function verifyEmailOtp(User $user, string $inputCode): array
    {
        $normalized = preg_replace('/\D+/', '', $inputCode) ?? '';
        if (strlen($normalized) !== 6) {
            return ['ok' => false, 'message' => 'Kode OTP harus terdiri dari 6 digit angka.'];
        }

        /** @var AdminLoginOtp|null $record */
        $record = $user->loginOtps()
            ->whereNull('used_at')
            ->latest('id')
            ->first();

        if (! $record) {
            return ['ok' => false, 'message' => 'Kode OTP tidak ditemukan atau sudah digunakan. Silakan kirim ulang OTP.'];
        }

        if ($record->isExpired()) {
            $record->update(['used_at' => now()]);

            return ['ok' => false, 'message' => 'Kode OTP sudah kedaluwarsa. Silakan kirim ulang OTP baru.'];
        }

        if ($record->attempts >= self::MAX_OTP_ATTEMPTS) {
            $record->update(['used_at' => now()]);

            return ['ok' => false, 'message' => 'Terlalu banyak percobaan salah. Silakan kirim ulang OTP baru.'];
        }

        if (! Hash::check($normalized, $record->code_hash)) {
            $nextAttempts = $record->attempts + 1;
            $updates = ['attempts' => $nextAttempts];
            if ($nextAttempts >= self::MAX_OTP_ATTEMPTS) {
                $updates['used_at'] = now();
            }
            $record->update($updates);

            $remaining = max(0, self::MAX_OTP_ATTEMPTS - $nextAttempts);

            return [
                'ok' => false,
                'message' => $remaining > 0
                    ? "Kode OTP salah. Sisa percobaan: {$remaining} kali."
                    : 'Batas percobaan OTP habis. Silakan kirim ulang OTP baru.',
            ];
        }

        $record->update(['used_at' => now()]);

        return ['ok' => true];
    }

    /**
     * @return array{ok: bool, message?: string}
     */
    public function verifySecondaryFactor(User $user, string $method, string $code): array
    {
        if ($method === 'recovery') {
            $normalized = strtoupper(trim($code));
            $compact = str_replace('-', '', $normalized);
            $hashes = $user->mfa_recovery_codes ?? [];

            if (empty($hashes) || $compact === '') {
                return ['ok' => false, 'message' => 'Recovery Code tidak valid atau belum tersedia.'];
            }

            $formatted = strlen($compact) === 8
                ? substr($compact, 0, 4).'-'.substr($compact, 4, 4)
                : $normalized;

            foreach ($hashes as $idx => $hash) {
                if (Hash::check($normalized, $hash) || Hash::check($formatted, $hash)) {
                    unset($hashes[$idx]);
                    $user->mfa_recovery_codes = array_values($hashes);
                    $user->save();

                    return ['ok' => true];
                }
            }

            return ['ok' => false, 'message' => 'Recovery Code salah atau sudah pernah digunakan.'];
        }

        if ($method === 'totp') {
            if (! $user->hasTotpEnabled()) {
                return ['ok' => false, 'message' => 'Authenticator App belum diaktifkan pada akun ini.'];
            }

            if (! $this->totpService->verify((string) $user->totp_secret, $code, 1)) {
                return ['ok' => false, 'message' => 'Kode Authenticator (TOTP) tidak sesuai atau sudah berganti.'];
            }

            return ['ok' => true];
        }

        // Security PIN (default step 3 when TOTP is not enabled)
        $pin = preg_replace('/\D+/', '', $code) ?? '';
        if (strlen($pin) !== 6) {
            return ['ok' => false, 'message' => 'Security PIN harus terdiri dari 6 digit angka.'];
        }

        if (empty($user->security_pin_hash)) {
            $defaultPin = (string) config('portfolio.admin.security_pin', '202601');
            $user->security_pin_hash = Hash::make($defaultPin);
            $user->save();
        }

        if (! Hash::check($pin, (string) $user->security_pin_hash)) {
            return ['ok' => false, 'message' => 'Security PIN tidak valid.'];
        }

        return ['ok' => true];
    }

    public function maskEmail(string $email): string
    {
        if (! str_contains($email, '@')) {
            return '***';
        }

        [$local, $domain] = explode('@', $email, 2);
        $len = strlen($local);

        if ($len <= 2) {
            $maskedLocal = substr($local, 0, 1).'*';
        } else {
            $maskedLocal = substr($local, 0, 2).str_repeat('*', min(5, max(2, $len - 3))).substr($local, -1);
        }

        return "{$maskedLocal}@{$domain}";
    }

    private function sendOtpMail(User $user, string $code, ?string $ipAddress): bool
    {
        $mailer = (string) config('mail.default', 'log');
        $smtpPassword = (string) config('mail.mailers.smtp.password', '');
        $requestedAtWib = now()->timezone('Asia/Jakarta')->format('d M Y, H:i:s').' WIB';

        if ($mailer === 'smtp' && trim($smtpPassword) === '') {
            Log::warning('Admin MFA OTP SMTP skipped: MAIL_PASSWORD is empty.', [
                'user_id' => $user->id,
                'email' => $user->email,
            ]);

            if (app()->environment('local')) {
                Log::warning("[LOCAL MFA FALLBACK] Admin login OTP for {$user->email}: {$code} (berlaku ".self::OTP_TTL_MINUTES.' menit)');
            }

            return false;
        }

        try {
            Mail::to($user->email)->send(new AdminLoginOtpMail(
                recipientName: $user->name,
                otpCode: $code,
                expiresMinutes: self::OTP_TTL_MINUTES,
                ipAddress: $ipAddress,
                requestedAtWib: $requestedAtWib,
            ));

            return true;
        } catch (\Throwable $e) {
            Log::error('Failed sending Admin MFA OTP email.', [
                'user_id' => $user->id,
                'error' => $e->getMessage(),
            ]);

            if (app()->environment('local')) {
                Log::warning("[LOCAL MFA FALLBACK] Admin login OTP for {$user->email}: {$code} (berlaku ".self::OTP_TTL_MINUTES.' menit)');
            }

            return false;
        }
    }
}
