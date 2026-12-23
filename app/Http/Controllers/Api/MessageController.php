<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\ContactMessageService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class MessageController extends Controller
{
    public function store(Request $request, ContactMessageService $contactService): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'min:2', 'max:120'],
            'email' => ['required', 'email', 'max:180'],
            'subject' => ['nullable', 'string', 'max:200'],
            'message' => ['required', 'string', 'min:5', 'max:2000'],
        ], [
            'name.required' => 'Nama wajib diisi.',
            'email.required' => 'Email wajib diisi.',
            'email.email' => 'Format email tidak valid.',
            'message.required' => 'Pesan wajib diisi.',
            'message.min' => 'Pesan minimal 5 karakter.',
        ]);

        $record = $contactService->storeAndNotify([
            'name' => trim(strip_tags($validated['name'])),
            'email' => strtolower(trim($validated['email'])),
            'subject' => trim(strip_tags((string) (($validated['subject'] ?? null) ?: 'Pesan Cepat via Footer'))),
            'message' => trim(strip_tags($validated['message'])),
            'source' => 'footer_form',
            'ip_address' => $request->ip(),
        ]);

        return response()->json([
            'status' => 'ok',
            'id' => $record->id,
            'message' => 'Pesan berhasil dikirim! Terima kasih telah menghubungi Fadel.',
        ], 201);
    }
}
