<?php

namespace Tests\Feature;

use App\Http\Controllers\Admin\AdminAuthController;
use App\Http\Controllers\Admin\AdminDashboardController;
use App\Mail\AdminLoginOtpMail;
use App\Models\AdminLoginOtp;
use App\Models\User;
use App\Services\TotpService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;
use Tests\TestCase;

class AdminMfaLoginTest extends TestCase
{
    use RefreshDatabase;

    private function createAdmin(array $overrides = []): User
    {
        return User::factory()->create(array_merge([
            'name' => 'Muhammad Fadel Sentosa',
            'email' => 'admin@fadel.test',
            'password' => Hash::make('SecretPass123!'),
            'mfa_mode' => '3fa',
            'security_pin_hash' => Hash::make('202601'),
        ], $overrides));
    }

    public function test_step1_valid_credentials_redirect_to_verify_without_authenticating_and_send_otp_mail(): void
    {
        Mail::fake();
        $admin = $this->createAdmin();

        $response = $this->post('/admin/login', [
            'email' => $admin->email,
            'password' => 'SecretPass123!',
        ]);

        $response->assertRedirect('/admin/verify');
        $this->assertGuest();

        Mail::assertSent(AdminLoginOtpMail::class, function (AdminLoginOtpMail $mail) use ($admin) {
            return $mail->hasTo($admin->email)
                && $mail->envelope()->subject === '[FADEL.DEV] Kode Verifikasi Login Admin'
                && preg_match('/^\d{6}$/', $mail->otpCode) === 1;
        });

        // Cannot bypass MFA by visiting /admin directly while mid-challenge
        $this->get('/admin')->assertRedirect('/admin/login');
        $this->assertGuest();
    }

    public function test_invalid_and_expired_otp_are_rejected(): void
    {
        Mail::fake();
        $admin = $this->createAdmin(['mfa_mode' => '2fa']);

        $this->post('/admin/login', [
            'email' => $admin->email,
            'password' => 'SecretPass123!',
        ])->assertRedirect('/admin/verify');

        // Wrong OTP
        $this->post('/admin/verify/otp', ['code' => '000000'])
            ->assertSessionHasErrors('code');
        $this->assertGuest();

        // Force expire latest OTP
        AdminLoginOtp::where('user_id', $admin->id)->update([
            'expires_at' => now()->subMinute(),
            'code_hash' => Hash::make('123456'),
        ]);

        $this->post('/admin/verify/otp', ['code' => '123456'])
            ->assertSessionHasErrors('code');
        $this->assertGuest();
    }

    public function test_2fa_mode_logs_in_immediately_after_valid_email_otp(): void
    {
        Mail::fake();
        $admin = $this->createAdmin(['mfa_mode' => '2fa']);

        $this->post('/admin/login', [
            'email' => $admin->email,
            'password' => 'SecretPass123!',
        ])->assertRedirect('/admin/verify');

        $capturedOtp = null;
        Mail::assertSent(AdminLoginOtpMail::class, function (AdminLoginOtpMail $mail) use (&$capturedOtp) {
            $capturedOtp = $mail->otpCode;

            return true;
        });

        $this->assertNotNull($capturedOtp);

        $this->post('/admin/verify/otp', ['code' => $capturedOtp])
            ->assertRedirect('/admin');

        $this->assertAuthenticatedAs($admin);
    }

    public function test_3fa_mode_advances_to_step3_and_verifies_security_pin(): void
    {
        Mail::fake();
        $admin = $this->createAdmin([
            'mfa_mode' => '3fa',
            'security_pin_hash' => Hash::make('654321'),
        ]);

        $this->post('/admin/login', [
            'email' => $admin->email,
            'password' => 'SecretPass123!',
        ])->assertRedirect('/admin/verify');

        $capturedOtp = null;
        Mail::assertSent(AdminLoginOtpMail::class, function (AdminLoginOtpMail $mail) use (&$capturedOtp) {
            $capturedOtp = $mail->otpCode;

            return true;
        });

        // Step 2 passes -> advances to Step 3, still guest!
        $this->post('/admin/verify/otp', ['code' => $capturedOtp])
            ->assertRedirect('/admin/verify');

        $this->assertGuest();
        $this->assertSame(3, session(AdminAuthController::SESSION_STEP));

        // Wrong PIN rejected
        $this->post('/admin/verify/factor', [
            'method' => 'pin',
            'code' => '111111',
        ])->assertSessionHasErrors('code');
        $this->assertGuest();

        // Correct PIN logs in
        $this->post('/admin/verify/factor', [
            'method' => 'pin',
            'code' => '654321',
        ])->assertRedirect('/admin');

        $this->assertAuthenticatedAs($admin);
    }

    public function test_3fa_mode_verifies_rfc6238_totp_and_single_use_recovery_code(): void
    {
        $totp = app(TotpService::class);
        $secret = $totp->generateSecret(20);
        $recovery = $totp->generateRecoveryCodes(8);

        $admin = $this->createAdmin([
            'mfa_mode' => '3fa',
            'totp_secret' => $secret,
            'totp_enabled_at' => now(),
            'mfa_recovery_codes' => $recovery['hashes'],
        ]);

        // Put session directly at Step 3
        $this->withSession([
            AdminAuthController::SESSION_USER_ID => $admin->id,
            AdminAuthController::SESSION_STEP => 3,
            AdminAuthController::SESSION_EXPIRES_AT => now()->addMinutes(10)->timestamp,
            AdminAuthController::SESSION_REMEMBER => false,
        ]);

        // Invalid TOTP rejected
        $invalidCode = $totp->getCode($secret, time() + 600);
        $this->post('/admin/verify/factor', [
            'method' => 'totp',
            'code' => $invalidCode,
        ])->assertSessionHasErrors('code');
        $this->assertGuest();

        // Valid TOTP succeeds
        $validCode = $totp->getCode($secret, time());
        $this->post('/admin/verify/factor', [
            'method' => 'totp',
            'code' => $validCode,
        ])->assertRedirect('/admin');
        $this->assertAuthenticatedAs($admin);

        // Logout & test single-use recovery code
        $this->post('/admin/logout');
        $this->assertGuest();

        $oneTimeCode = $recovery['plain'][0];
        $this->withSession([
            AdminAuthController::SESSION_USER_ID => $admin->id,
            AdminAuthController::SESSION_STEP => 3,
            AdminAuthController::SESSION_EXPIRES_AT => now()->addMinutes(10)->timestamp,
            AdminAuthController::SESSION_REMEMBER => false,
        ]);

        $this->post('/admin/verify/factor', [
            'method' => 'recovery',
            'code' => $oneTimeCode,
        ])->assertRedirect('/admin');
        $this->assertAuthenticatedAs($admin);

        // Verify recovery code count decremented from 8 -> 7
        $admin->refresh();
        $this->assertCount(7, $admin->mfa_recovery_codes ?? []);

        // Reuse of same recovery code must fail
        $this->post('/admin/logout');
        $this->withSession([
            AdminAuthController::SESSION_USER_ID => $admin->id,
            AdminAuthController::SESSION_STEP => 3,
            AdminAuthController::SESSION_EXPIRES_AT => now()->addMinutes(10)->timestamp,
            AdminAuthController::SESSION_REMEMBER => false,
        ]);
        $this->post('/admin/verify/factor', [
            'method' => 'recovery',
            'code' => $oneTimeCode,
        ])->assertSessionHasErrors('code');
        $this->assertGuest();
    }

    public function test_admin_dashboard_can_update_mfa_mode_pin_and_enable_disable_totp(): void
    {
        $admin = $this->createAdmin(['mfa_mode' => '3fa']);
        $totp = app(TotpService::class);

        $this->actingAs($admin);

        // Update mode to 2fa
        $this->patch('/admin/security/mfa-mode', ['mfa_mode' => '2fa'])
            ->assertRedirect();
        $this->assertSame('2fa', $admin->fresh()->mfa_mode);

        // Wrong current password rejects PIN change
        $this->patch('/admin/security/pin', [
            'current_password' => 'WrongPass!',
            'pin' => '998877',
            'pin_confirmation' => '998877',
        ])->assertSessionHasErrors('current_password');

        // Valid PIN change succeeds
        $this->patch('/admin/security/pin', [
            'current_password' => 'SecretPass123!',
            'pin' => '998877',
            'pin_confirmation' => '998877',
        ])->assertRedirect();
        $this->assertTrue(Hash::check('998877', (string) $admin->fresh()->security_pin_hash));

        // Start TOTP setup -> session secret stored
        $this->post('/admin/security/totp/setup')->assertRedirect();
        $setupSecret = session(AdminDashboardController::SESSION_TOTP_SETUP_SECRET);
        $this->assertIsString($setupSecret);

        // Dashboard renders pure SVG QR without imagick
        $dashboardRes = $this->get('/admin')->assertOk();
        $dashboardProps = $dashboardRes->original->getData()['page']['props'];
        $this->assertStringContainsString('<svg', $dashboardProps['mfa']['pending_totp']['qr_svg']);

        // Confirm TOTP with valid code
        $validCode = $totp->getCode($setupSecret);
        $this->post('/admin/security/totp/confirm', ['totp_code' => $validCode])
            ->assertRedirect()
            ->assertSessionHas('fresh_recovery_codes');

        $admin->refresh();
        $this->assertTrue($admin->hasTotpEnabled());
        $this->assertCount(8, $admin->mfa_recovery_codes ?? []);

        // Disable TOTP with valid current password
        $this->delete('/admin/security/totp', ['current_password' => 'SecretPass123!'])
            ->assertRedirect();
        $this->assertFalse($admin->fresh()->hasTotpEnabled());

        // Emergency Artisan reset command
        $this->artisan('admin:reset-mfa', ['--email' => $admin->email])
            ->assertExitCode(0);
        $this->assertSame('3fa', $admin->fresh()->mfa_mode);
        $this->assertFalse($admin->fresh()->hasTotpEnabled());
    }

    public function test_3fa_login_flow_works_with_cookie_session_driver(): void
    {
        Mail::fake();
        config(['session.driver' => 'cookie']);

        $admin = $this->createAdmin([
            'mfa_mode' => '3fa',
            'security_pin_hash' => Hash::make('445566'),
        ]);

        $this->post('/admin/login', [
            'email' => $admin->email,
            'password' => 'SecretPass123!',
        ])->assertRedirect('/admin/verify');

        $this->assertGuest();

        $capturedOtp = null;
        Mail::assertSent(AdminLoginOtpMail::class, function (AdminLoginOtpMail $mail) use (&$capturedOtp) {
            $capturedOtp = $mail->otpCode;

            return true;
        });

        $this->assertNotNull($capturedOtp);

        $this->post('/admin/verify/otp', ['code' => $capturedOtp])
            ->assertRedirect('/admin/verify');

        $this->assertGuest();

        $this->post('/admin/verify/factor', [
            'method' => 'pin',
            'code' => '445566',
        ])->assertRedirect('/admin');

        $this->assertAuthenticatedAs($admin);
    }
}
