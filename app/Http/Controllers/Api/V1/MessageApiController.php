<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Api\V1\Concerns\ApiResponses;
use App\Http\Controllers\Controller;
use App\Http\Requests\Api\V1\StoreMessageRequest;
use App\Http\Resources\V1\PublicMessageReceiptResource;
use App\Services\ContactMessageService;
use Illuminate\Http\JsonResponse;

class MessageApiController extends Controller
{
    use ApiResponses;

    public function store(StoreMessageRequest $request, ContactMessageService $contactService): JsonResponse
    {
        $validated = $request->validated();

        $record = $contactService->storeAndNotify([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'subject' => ($validated['subject'] ?? null) ?: 'Pesan via REST API v1',
            'message' => $validated['message'],
            'source' => 'api_v1',
            'ip_address' => $request->ip(),
        ]);

        return $this->successResponse(
            (new PublicMessageReceiptResource($record))->resolve($request),
            'Pesan berhasil dikirim dan tersimpan dengan aman.',
            201
        );
    }
}
