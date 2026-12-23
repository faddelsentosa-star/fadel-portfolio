<?php

namespace App\Services;

use App\Mail\ContactMessageReceived;
use App\Models\ContactMessage;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Testing\Fakes\MailFake;

class ContactMessageService
{
    /**
     * Persist an incoming contact message to MySQL first, then attempt
     * sending a Gmail SMTP notification without ever breaking the caller response.
     */
    public function storeAndNotify(array $attributes): ContactMessage
    {
        $record = ContactMessage::create($attributes);

        $this->sendNotificationSafely($record);

        return $record;
    }

    private function sendNotificationSafely(ContactMessage $record): void
    {
        $isFake = Mail::getFacadeRoot() instanceof MailFake;
        $mailer = strtolower((string) config('mail.default', 'log'));
        $smtpPassword = trim((string) config('mail.mailers.smtp.password', ''));
        $recipient = trim((string) config('mail.contact_to', config('mail.from.address', '')));

        if ($recipient === '') {
            Log::warning('Contact notification skipped: MAIL_CONTACT_TO / MAIL_FROM_ADDRESS is empty.', [
                'contact_message_id' => $record->id,
            ]);

            return;
        }

        if (! $isFake && $mailer === 'smtp' && $smtpPassword === '') {
            Log::warning('Gmail SMTP notification skipped because MAIL_PASSWORD is empty. Contact message saved to database.', [
                'contact_message_id' => $record->id,
                'source' => $record->source,
            ]);

            return;
        }

        try {
            Mail::to($recipient)->send(new ContactMessageReceived($record));
        } catch (\Throwable $e) {
            Log::error('Failed to send Gmail contact notification; message preserved in database.', [
                'contact_message_id' => $record->id,
                'source' => $record->source,
                'recipient' => $recipient,
                'error' => $e->getMessage(),
            ]);
        }
    }
}
