<?php

namespace App\Http\Controllers;

use App\Services\ContactMessageService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class ContactController extends Controller
{
    public function store(Request $request, ContactMessageService $contactService): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'min:2', 'max:120'],
            'email' => ['required', 'email', 'max:180'],
            'subject' => ['required', 'string', 'min:3', 'max:200'],
            'message' => ['required', 'string', 'min:10', 'max:3000'],
        ], [
            'name.required' => 'Nama lengkap wajib diisi.',
            'email.required' => 'Alamat email wajib diisi.',
            'email.email' => 'Format email tidak valid.',
            'subject.required' => 'Subjek pesan wajib diisi.',
            'message.required' => 'Isi pesan wajib diisi.',
            'message.min' => 'Pesan minimal 10 karakter agar jelas.',
        ]);

        $contactService->storeAndNotify([
            'name' => trim(strip_tags($validated['name'])),
            'email' => strtolower(trim($validated['email'])),
            'subject' => trim(strip_tags($validated['subject'])),
            'message' => trim(strip_tags($validated['message'])),
            'source' => 'contact_page',
            'ip_address' => $request->ip(),
        ]);

        return back()->with('success', 'Terima kasih! Pesan Anda berhasil tersimpan dan akan segera dibalas.');
    }
}
