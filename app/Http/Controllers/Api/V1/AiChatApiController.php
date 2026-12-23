<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Api\V1\Concerns\ApiResponses;
use App\Http\Controllers\Controller;
use App\Http\Requests\Api\V1\AiChatRequest;
use App\Services\FadelAiService;
use Illuminate\Http\JsonResponse;

class AiChatApiController extends Controller
{
    use ApiResponses;

    public function __invoke(AiChatRequest $request, FadelAiService $aiService): JsonResponse
    {
        $validated = $request->validated();

        $result = $aiService->chat(
            $validated['message'],
            $validated['history'] ?? []
        );

        return $this->successResponse([
            'reply' => $result['reply'],
            'source' => $result['source'],
        ], 'AI response generated successfully.');
    }
}
