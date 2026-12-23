<?php

namespace Tests\Feature;

use App\Mail\ContactMessageReceived;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Mail\PendingMail;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use RuntimeException;
use Tests\TestCase;

class ContactMailNotificationTest extends TestCase
{
    use RefreshDatabase;

    public function test_contact_page_sends_gmail_notification_with_subject_and_reply_to(): void
    {
        Mail::fake();
        config(['mail.contact_to' => 'faddelsentosa+portfolio@gmail.com']);

        $this->post('/kontak', [
            'name' => 'Rizky Pratama',
            'email' => 'rizky@example.com',
            'subject' => 'Tawaran Proyek Web',
            'message' => 'Halo Fadel, kami ingin membangun aplikasi web inventori.',
        ])
            ->assertRedirect()
            ->assertSessionHas('success');

        $this->assertDatabaseHas('contact_messages', [
            'email' => 'rizky@example.com',
            'source' => 'contact_page',
        ]);

        Mail::assertSent(ContactMessageReceived::class, function (ContactMessageReceived $mail) {
            $html = $mail->render();

            return $mail->hasTo('faddelsentosa+portfolio@gmail.com')
                && $mail->hasSubject('[FADEL.DEV] Pesan Baru dari Rizky Pratama')
                && $mail->hasReplyTo('rizky@example.com', 'Rizky Pratama')
                && str_contains($html, 'Halaman Kontak')
                && str_contains($html, 'WIB')
                && str_contains($html, 'aplikasi web inventori');
        });
    }

    public function test_footer_and_api_v1_endpoints_send_notifications_with_correct_source_labels(): void
    {
        Mail::fake();
        config(['mail.contact_to' => 'faddelsentosa+portfolio@gmail.com']);

        $this->postJson('/api/messages', [
            'name' => 'Dina Lestari',
            'email' => 'dina@example.com',
            'message' => 'Halo dari widget footer website!',
        ])->assertCreated();

        $this->postJson('/api/v1/messages', [
            'name' => 'Agus Wijaya',
            'email' => 'agus@example.com',
            'subject' => 'Integrasi API',
            'message' => 'Pesan pengujian melalui endpoint REST API v1.',
        ])->assertCreated();

        Mail::assertSent(ContactMessageReceived::class, 2);

        Mail::assertSent(ContactMessageReceived::class, function (ContactMessageReceived $mail) {
            return $mail->hasSubject('[FADEL.DEV] Pesan Baru dari Dina Lestari')
                && $mail->hasReplyTo('dina@example.com', 'Dina Lestari')
                && str_contains($mail->render(), 'Footer');
        });

        Mail::assertSent(ContactMessageReceived::class, function (ContactMessageReceived $mail) {
            return $mail->hasSubject('[FADEL.DEV] Pesan Baru dari Agus Wijaya')
                && $mail->hasReplyTo('agus@example.com', 'Agus Wijaya')
                && str_contains($mail->render(), 'REST API v1');
        });
    }

    public function test_empty_smtp_password_logs_warning_and_still_saves_message(): void
    {
        config([
            'mail.default' => 'smtp',
            'mail.mailers.smtp.password' => '',
            'mail.contact_to' => 'faddelsentosa+portfolio@gmail.com',
        ]);

        Log::shouldReceive('warning')
            ->once()
            ->withArgs(fn (string $message) => str_contains($message, 'MAIL_PASSWORD is empty'));

        $this->postJson('/api/v1/messages', [
            'name' => 'Local Tester',
            'email' => 'local@example.com',
            'subject' => 'Test Tanpa Password SMTP',
            'message' => 'Pesan harus tetap tersimpan walau MAIL_PASSWORD masih kosong.',
        ])
            ->assertCreated()
            ->assertJsonPath('status', 'success');

        $this->assertDatabaseHas('contact_messages', [
            'email' => 'local@example.com',
            'source' => 'api_v1',
        ]);
    }

    public function test_mailer_exception_is_caught_logged_and_does_not_fail_request(): void
    {
        config([
            'mail.default' => 'smtp',
            'mail.mailers.smtp.password' => 'dummy-test-password',
            'mail.contact_to' => 'faddelsentosa+portfolio@gmail.com',
        ]);

        $pendingMail = $this->mock(PendingMail::class);
        $pendingMail->shouldReceive('send')
            ->once()
            ->andThrow(new RuntimeException('SMTP connection timed out'));

        Mail::shouldReceive('getFacadeRoot')->andReturn(new \stdClass);
        Mail::shouldReceive('to')
            ->once()
            ->with('faddelsentosa+portfolio@gmail.com')
            ->andReturn($pendingMail);

        Log::shouldReceive('error')
            ->once()
            ->withArgs(fn (string $message) => str_contains($message, 'Failed to send Gmail contact notification'));

        $this->postJson('/api/v1/messages', [
            'name' => 'Fail Safe User',
            'email' => 'failsafe@example.com',
            'subject' => 'SMTP Failure Test',
            'message' => 'Pesan harus tetap tersimpan walau server SMTP error.',
        ])
            ->assertCreated()
            ->assertJsonPath('status', 'success');

        $this->assertDatabaseHas('contact_messages', [
            'email' => 'failsafe@example.com',
            'subject' => 'SMTP Failure Test',
        ]);
    }
}
