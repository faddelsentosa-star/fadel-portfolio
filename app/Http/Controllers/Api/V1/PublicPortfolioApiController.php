<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Api\V1\Concerns\ApiResponses;
use App\Http\Controllers\Controller;
use App\Http\Resources\V1\ExperienceResource;
use App\Http\Resources\V1\ProjectResource;
use App\Models\Experience;
use App\Models\Project;
use App\Services\ProfilePhotoService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PublicPortfolioApiController extends Controller
{
    use ApiResponses;

    public function profile(ProfilePhotoService $photoService): JsonResponse
    {
        $owner = config('portfolio.owner', []);
        $languages = config('portfolio.languages', []);
        $photoInfo = $photoService->resolveInfo();

        return $this->successResponse([
            'name' => $owner['name'] ?? 'Muhammad Fadel Sentosa',
            'brand' => $owner['brand'] ?? 'FADEL.DEV',
            'role' => $owner['role'] ?? '',
            'bio' => $owner['bio'] ?? '',
            'avatar_url' => $photoInfo['avatar_url'],
            'avatar_source' => $photoInfo['avatar_source'],
            'location' => $owner['location'] ?? '',
            'education' => [
                'university' => $owner['university'] ?? '',
                'major' => $owner['major'] ?? '',
            ],
            'availability' => $owner['availability'] ?? '',
            'languages' => $languages,
            'socials' => [
                'email' => $owner['email'] ?? '',
                'github' => $owner['github'] ?? '',
                'github_handle' => $owner['github_handle'] ?? '',
                'instagram' => $owner['instagram'] ?? '',
                'instagram_handle' => $owner['instagram_handle'] ?? '',
                'tiktok' => $owner['tiktok'] ?? '',
                'tiktok_handle' => $owner['tiktok_handle'] ?? '',
                'whatsapp' => $owner['whatsapp'] ?? '',
            ],
            'stats' => [
                'projects' => Project::count(),
                'experiences' => Experience::count(),
                'tech_stack' => (int) config('portfolio.progress.kpis.tech_stack_count', 17),
            ],
        ], 'Profile retrieved successfully.');
    }

    public function projects(Request $request): JsonResponse
    {
        $query = Project::query()->orderBy('sort_order')->orderByDesc('id');

        $category = trim((string) $request->query('category', ''));
        if ($category !== '' && strcasecmp($category, 'all') !== 0 && strcasecmp($category, 'semua') !== 0) {
            $query->where('category', $category);
        }

        if ($request->boolean('featured')) {
            $query->where('is_featured', true);
        }

        $search = trim((string) $request->query('search', ''));
        if ($search !== '') {
            $escaped = addcslashes($search, '%_\\');
            $pattern = '%'.$escaped.'%';
            $query->where(function ($sub) use ($pattern) {
                $sub->where('title', 'like', $pattern)
                    ->orWhere('summary', 'like', $pattern)
                    ->orWhere('description', 'like', $pattern)
                    ->orWhere('tech_stack', 'like', $pattern);
            });
        }

        $items = $query->get();

        return $this->successResponse(
            ProjectResource::collection($items)->resolve($request),
            'Projects retrieved successfully.',
            200,
            [
                'total' => $items->count(),
                'filters' => [
                    'category' => $category !== '' ? $category : null,
                    'search' => $search !== '' ? $search : null,
                    'featured' => $request->boolean('featured') ? true : null,
                ],
            ]
        );
    }

    public function showProject(Request $request, string $slug): JsonResponse
    {
        $project = Project::query()->where('slug', $slug)->firstOrFail();

        return $this->successResponse(
            (new ProjectResource($project))->resolve($request),
            'Project retrieved successfully.'
        );
    }

    public function experiences(Request $request): JsonResponse
    {
        $query = Experience::query()->orderBy('sort_order');

        $type = trim((string) ($request->query('type') ?? $request->query('category') ?? ''));
        if ($type !== '' && strcasecmp($type, 'all') !== 0 && strcasecmp($type, 'semua') !== 0) {
            $query->where('category', $type);
        }

        $items = $query->get();

        return $this->successResponse(
            ExperienceResource::collection($items)->resolve($request),
            'Experiences retrieved successfully.',
            200,
            [
                'total' => $items->count(),
                'filters' => [
                    'type' => $type !== '' ? $type : null,
                ],
            ]
        );
    }

    public function skills(): JsonResponse
    {
        $groups = config('portfolio.skills', []);
        $languages = config('portfolio.languages', []);

        return $this->successResponse([
            'categories' => $groups,
            'languages' => $languages,
        ], 'Skills retrieved successfully.', 200, [
            'total_categories' => count($groups),
            'total_languages' => count($languages),
        ]);
    }

    public function progress(): JsonResponse
    {
        $progress = config('portfolio.progress', []);
        $projectCount = Project::count();

        return $this->successResponse([
            'kpis' => [
                'total_projects' => $projectCount,
                'tech_stack_count' => (int) ($progress['kpis']['tech_stack_count'] ?? 17),
                'coding_hours' => (int) ($progress['kpis']['coding_hours'] ?? 1480),
                'years_of_growth' => (int) ($progress['kpis']['years_of_growth'] ?? 3),
            ],
            'labels' => $progress['labels'] ?? [],
            'series' => $progress['series'] ?? [],
            'radar' => $progress['radar'] ?? [],
            'quarterly_output' => $progress['quarterly_output'] ?? [],
            'roadmap' => $progress['roadmap'] ?? [],
        ], 'Progress metrics retrieved successfully.');
    }
}
