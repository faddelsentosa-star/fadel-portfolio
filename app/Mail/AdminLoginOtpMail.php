<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class AdminLoginOtpMail extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(
        public string $recipientName,
        public string $otpCode,
        public int $expiresMinutes,
        public ?string $ipAddress,
        public string $requestedAtWib,
    ) {}

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: '[FADEL.DEV] Kode Verifikasi Login Admin',
        );
    }

    public function content(): Content
    {
        return new Content(
            view: 'emails.admin-login-otp',
        );
    }
}
