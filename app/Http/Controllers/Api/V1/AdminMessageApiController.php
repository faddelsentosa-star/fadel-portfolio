<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Api\V1\Concerns\ApiResponses;
use App\Http\Controllers\Controller;
use App\Http\Resources\V1\AdminContactMessageResource;
use App\Models\ContactMessage;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AdminMessageApiController extends Controller
{
    use ApiResponses;

    public function index(Request $request): JsonResponse
    {
        $perPage = min(100, max(1, (int) $request->query('per_page', 20)));

        $query = ContactMessage::query()->latest();

        if ($request->boolean('unread')) {
            $query->where('is_read', false);
        }

        $paginator = $query->paginate($perPage);

        return $this->successResponse(
            AdminContactMessageResource::collection($paginator->items())->resolve($request),
            'Messages retrieved successfully.',
            200,
            [
                'current_page' => $paginator->currentPage(),
                'per_page' => $paginator->perPage(),
                'total' => $paginator->total(),
                'last_page' => $paginator->lastPage(),
                'unread_count' => ContactMessage::where('is_read', false)->count(),
            ]
        );
    }

    public function markRead(Request $request, ContactMessage $message): JsonResponse
    {
        $isRead = $request->has('is_read') ? $request->boolean('is_read') : true;
        $message->update(['is_read' => $isRead]);

        return $this->successResponse(
            (new AdminContactMessageResource($message->fresh()))->resolve($request),
            $isRead ? 'Message marked as read.' : 'Message marked as unread.'
        );
    }

    public function destroy(ContactMessage $message): JsonResponse
    {
        $message->delete();

        return $this->successResponse(null, 'Message deleted successfully.');
    }
}
