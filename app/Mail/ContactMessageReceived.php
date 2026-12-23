<?php

namespace App\Mail;

use App\Models\ContactMessage;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Address;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class ContactMessageReceived extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(public readonly ContactMessage $contactMessage) {}

    public function envelope(): Envelope
    {
        $cleanName = $this->cleanHeaderValue($this->contactMessage->name);

        return new Envelope(
            replyTo: [
                new Address($this->contactMessage->email, $cleanName),
            ],
            subject: "[FADEL.DEV] Pesan Baru dari {$cleanName}",
        );
    }

    public function content(): Content
    {
        return new Content(
            view: 'emails.contact-message',
            with: [
                'msg' => $this->contactMessage,
                'sourceLabel' => $this->sourceLabel(),
                'receivedAtWib' => $this->receivedAtWib(),
            ],
        );
    }

    public function sourceLabel(): string
    {
        return match ($this->contactMessage->source) {
            'contact_page' => 'Halaman Kontak',
            'footer_form' => 'Footer',
            'api_v1' => 'REST API v1',
            default => (string) $this->contactMessage->source,
        };
    }

    public function receivedAtWib(): string
    {
        $timestamp = $this->contactMessage->created_at ?? now();

        return $timestamp->copy()->timezone('Asia/Jakarta')->format('d M Y, H:i:s').' WIB';
    }

    private function cleanHeaderValue(string $value): string
    {
        return trim((string) preg_replace('/[\r\n]+/', ' ', $value));
    }
}
