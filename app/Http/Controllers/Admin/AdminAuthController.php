<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Services\AdminMfaService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Inertia\Inertia;
use Inertia\Response;

class AdminAuthController extends Controller
{
    public const SESSION_USER_ID = 'mfa_pending_user_id';

    public const SESSION_STEP = 'mfa_step';

    public const SESSION_EXPIRES_AT = 'mfa_expires_at';

    public const SESSION_REMEMBER = 'mfa_remember';

    public const SESSION_OTP_SENT_AT = 'mfa_otp_sent_at';

    public function showLogin(): Response|RedirectResponse
    {
        if (Auth::check()) {
            return redirect()->route('admin.dashboard');
        }

        return Inertia::render('Admin/Login');
    }

    public function login(Request $request, AdminMfaService $mfaService): RedirectResponse
    {
        $credentials = $request->validate([
            'email' => ['required', 'email'],
            'password' => ['required', 'string'],
        ], [
            'email.required' => 'Email admin wajib diisi.',
            'email.email' => 'Format email tidak valid.',
            'password.required' => 'Password wajib diisi.',
        ]);

        /** @var User|null $user */
        $user = User::where('email', $credentials['email'])->first();

        if (! $user || ! Hash::check($credentials['password'], $user->password)) {
            return back()->withErrors([
                'email' => 'Email atau password tidak sesuai.',
            ])->onlyInput('email');
        }

        // Regenerate session ID without authenticating the user yet (prevent session fixation)
        $request->session()->regenerate();
        $this->clearChallengeSession($request);

        $request->session()->put([
            self::SESSION_USER_ID => $user->id,
            self::SESSION_STEP => 2,
            self::SESSION_EXPIRES_AT => now()->addMinutes(AdminMfaService::CHALLENGE_TTL_MINUTES)->timestamp,
            self::SESSION_REMEMBER => $request->boolean('remember'),
            self::SESSION_OTP_SENT_AT => now()->timestamp,
        ]);

        $issued = $mfaService->issueEmailOtp($user, $request->ip());

        $message = $issued['mail_sent']
            ? 'Kode OTP 6 digit telah dikirim ke email admin Anda.'
            : 'Kode OTP telah dibuat. Jika email belum masuk di mode lokal, periksa storage/logs/laravel.log.';

        return redirect()->route('admin.verify.show')->with('success', $message);
    }

    public function showVerify(Request $request, AdminMfaService $mfaService): Response|RedirectResponse
    {
        if (Auth::check()) {
            return redirect()->route('admin.dashboard');
        }

        $user = $this->resolvePendingUser($request);
        if (! $user) {
            $this->clearChallengeSession($request);

            return redirect()->route('admin.login')->with('error', 'Sesi verifikasi tidak ditemukan atau sudah berakhir. Silakan login ulang.');
        }

        $step = (int) $request->session()->get(self::SESSION_STEP, 2);
        $expiresAt = (int) $request->session()->get(self::SESSION_EXPIRES_AT, now()->timestamp);
        $otpSentAt = (int) $request->session()->get(self::SESSION_OTP_SENT_AT, 0);

        $latestOtp = $user->loginOtps()
            ->whereNull('used_at')
            ->latest('id')
            ->first();

        $otpExpiresIn = $latestOtp ? max(0, now()->diffInSeconds($latestOtp->expires_at, false)) : 0;
        $resendCooldown = max(0, AdminMfaService::RESEND_COOLDOWN_SECONDS - (now()->timestamp - $otpSentAt));

        return Inertia::render('Admin/Verify', [
            'step' => $step === 3 ? 3 : 2,
            'mfaMode' => ($user->mfa_mode ?: '3fa') === '2fa' ? '2fa' : '3fa',
            'maskedEmail' => $mfaService->maskEmail($user->email),
            'hasTotp' => $user->hasTotpEnabled(),
            'hasRecoveryCodes' => ! empty($user->mfa_recovery_codes),
            'challengeExpiresIn' => max(0, $expiresAt - now()->timestamp),
            'otpExpiresIn' => (int) $otpExpiresIn,
            'resendCooldown' => (int) $resendCooldown,
        ]);
    }

    public function verifyOtp(Request $request, AdminMfaService $mfaService): RedirectResponse
    {
        $user = $this->resolvePendingUser($request);
        if (! $user) {
            $this->clearChallengeSession($request);

            return redirect()->route('admin.login')->with('error', 'Sesi verifikasi sudah kedaluwarsa. Silakan login ulang.');
        }

        if ((int) $request->session()->get(self::SESSION_STEP, 2) !== 2) {
            return redirect()->route('admin.verify.show');
        }

        $data = $request->validate([
            'code' => ['required', 'string', 'regex:/^\d{6}$/'],
        ], [
            'code.required' => 'Kode OTP wajib diisi.',
            'code.regex' => 'Kode OTP harus terdiri dari 6 digit angka.',
        ]);

        $result = $mfaService->verifyEmailOtp($user, $data['code']);
        if (! $result['ok']) {
            return back()->withErrors(['code' => $result['message'] ?? 'Kode OTP tidak valid.']);
        }

        $mfaMode = ($user->mfa_mode ?: '3fa') === '2fa' ? '2fa' : '3fa';

        if ($mfaMode === '2fa') {
            return $this->completeLogin($request, $user, 'Verifikasi 2 langkah berhasil. Selamat datang di Admin Dashboard.');
        }

        $request->session()->put(self::SESSION_STEP, 3);
        $request->session()->put(
            self::SESSION_EXPIRES_AT,
            now()->addMinutes(AdminMfaService::CHALLENGE_TTL_MINUTES)->timestamp
        );

        return redirect()->route('admin.verify.show')->with(
            'success',
            'OTP Email terverifikasi. Lanjutkan ke verifikasi langkah 3.'
        );
    }

    public function resendOtp(Request $request, AdminMfaService $mfaService): RedirectResponse
    {
        $user = $this->resolvePendingUser($request);
        if (! $user) {
            $this->clearChallengeSession($request);

            return redirect()->route('admin.login')->with('error', 'Sesi verifikasi sudah berakhir. Silakan login ulang.');
        }

        if ((int) $request->session()->get(self::SESSION_STEP, 2) !== 2) {
            return redirect()->route('admin.verify.show');
        }

        $lastSentAt = (int) $request->session()->get(self::SESSION_OTP_SENT_AT, 0);
        $elapsed = now()->timestamp - $lastSentAt;

        if ($elapsed < AdminMfaService::RESEND_COOLDOWN_SECONDS) {
            $remaining = AdminMfaService::RESEND_COOLDOWN_SECONDS - $elapsed;

            return back()->withErrors([
                'code' => "Tunggu {$remaining} detik sebelum mengirim ulang OTP.",
            ]);
        }

        $issued = $mfaService->issueEmailOtp($user, $request->ip());
        $request->session()->put(self::SESSION_OTP_SENT_AT, now()->timestamp);
        $request->session()->put(
            self::SESSION_EXPIRES_AT,
            now()->addMinutes(AdminMfaService::CHALLENGE_TTL_MINUTES)->timestamp
        );

        $message = $issued['mail_sent']
            ? 'Kode OTP baru telah dikirim ke email admin Anda.'
            : 'Kode OTP baru telah dibuat (mode lokal: cek storage/logs/laravel.log).';

        return back()->with('success', $message);
    }

    public function verifyFactor(Request $request, AdminMfaService $mfaService): RedirectResponse
    {
        $user = $this->resolvePendingUser($request);
        if (! $user) {
            $this->clearChallengeSession($request);

            return redirect()->route('admin.login')->with('error', 'Sesi verifikasi sudah berakhir. Silakan login ulang.');
        }

        if ((int) $request->session()->get(self::SESSION_STEP, 2) !== 3) {
            return redirect()->route('admin.verify.show')->with('error', 'Selesaikan verifikasi OTP Email terlebih dahulu.');
        }

        $data = $request->validate([
            'method' => ['required', 'string', 'in:pin,totp,recovery'],
            'code' => ['required', 'string', 'max:32'],
        ], [
            'code.required' => 'Kode verifikasi wajib diisi.',
        ]);

        $result = $mfaService->verifySecondaryFactor($user, $data['method'], $data['code']);
        if (! $result['ok']) {
            return back()->withErrors(['code' => $result['message'] ?? 'Verifikasi gagal.']);
        }

        return $this->completeLogin($request, $user, 'Verifikasi 3 langkah berhasil. Selamat datang di Admin Dashboard.');
    }

    public function cancelVerify(Request $request): RedirectResponse
    {
        $this->clearChallengeSession($request);

        return redirect()->route('admin.login')->with('success', 'Proses verifikasi dibatalkan.');
    }

    public function logout(Request $request): RedirectResponse
    {
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect()->route('home');
    }

    private function resolvePendingUser(Request $request): ?User
    {
        $userId = $request->session()->get(self::SESSION_USER_ID);
        $expiresAt = (int) $request->session()->get(self::SESSION_EXPIRES_AT, 0);

        if (! $userId || $expiresAt <= now()->timestamp) {
            return null;
        }

        return User::find($userId);
    }

    private function completeLogin(Request $request, User $user, string $flashMessage): RedirectResponse
    {
        $remember = (bool) $request->session()->get(self::SESSION_REMEMBER, false);
        $this->clearChallengeSession($request);

        Auth::login($user, $remember);
        $request->session()->regenerate();

        return redirect()->intended(route('admin.dashboard'))->with('success', $flashMessage);
    }

    private function clearChallengeSession(Request $request): void
    {
        $request->session()->forget([
            self::SESSION_USER_ID,
            self::SESSION_STEP,
            self::SESSION_EXPIRES_AT,
            self::SESSION_REMEMBER,
            self::SESSION_OTP_SENT_AT,
        ]);
    }
}
