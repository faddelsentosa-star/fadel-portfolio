<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Api\V1\Concerns\ApiResponses;
use App\Http\Controllers\Controller;
use App\Http\Requests\Api\V1\StoreProjectRequest;
use App\Http\Requests\Api\V1\UpdateProjectRequest;
use App\Http\Resources\V1\ProjectResource;
use App\Models\Project;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Str;

class AdminProjectApiController extends Controller
{
    use ApiResponses;

    public function store(StoreProjectRequest $request): JsonResponse
    {
        $data = $request->validated();
        $data['slug'] = $this->generateUniqueSlug($data['title']);
        $data['is_featured'] = (bool) ($data['is_featured'] ?? false);
        $data['sort_order'] = (int) ($data['sort_order'] ?? 0);

        $project = Project::create($data);

        return $this->successResponse(
            (new ProjectResource($project))->resolve($request),
            'Project created successfully.',
            201
        );
    }

    public function update(UpdateProjectRequest $request, Project $project): JsonResponse
    {
        $data = $request->validated();

        if (isset($data['title']) && $data['title'] !== $project->title) {
            $data['slug'] = $this->generateUniqueSlug($data['title'], $project->id);
        }

        $project->update($data);

        return $this->successResponse(
            (new ProjectResource($project->fresh()))->resolve($request),
            'Project updated successfully.'
        );
    }

    public function destroy(Project $project): JsonResponse
    {
        $project->delete();

        return $this->successResponse(null, 'Project deleted successfully.');
    }

    private function generateUniqueSlug(string $title, ?int $ignoreId = null): string
    {
        $base = Str::slug($title) ?: 'proyek';
        $slug = $base;
        $counter = 2;

        while (Project::where('slug', $slug)
            ->when($ignoreId, fn ($q) => $q->where('id', '!=', $ignoreId))
            ->exists()) {
            $slug = "{$base}-{$counter}";
            $counter++;
        }

        return $slug;
    }
}
