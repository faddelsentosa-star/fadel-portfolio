<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ContactMessage;
use App\Models\Project;
use App\Services\ProfilePhotoService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class AdminDashboardController extends Controller
{
    public function index(ProfilePhotoService $photoService): Response
    {
        return Inertia::render('Admin/Dashboard', [
            'projects' => Project::query()->orderBy('sort_order')->orderByDesc('id')->get(),
            'messages' => ContactMessage::query()->latest()->limit(100)->get(),
            'profilePhoto' => $photoService->resolveInfo(),
            'stats' => [
                'totalProjects' => Project::count(),
                'featuredProjects' => Project::where('is_featured', true)->count(),
                'totalMessages' => ContactMessage::count(),
                'unreadMessages' => ContactMessage::where('is_read', false)->count(),
            ],
        ]);
    }

    public function updateProfilePhoto(Request $request, ProfilePhotoService $photoService): RedirectResponse
    {
        $request->validate([
            'photo' => ['required', 'image', 'mimes:jpg,jpeg,png,webp', 'max:3072'],
        ], [
            'photo.required' => 'Silakan pilih file foto terlebih dahulu.',
            'photo.image' => 'File yang diunggah harus berupa gambar valid.',
            'photo.mimes' => 'Format foto harus JPG, JPEG, PNG, atau WebP.',
            'photo.max' => 'Ukuran maksimal foto profil adalah 3MB.',
        ]);

        $user = $request->user();
        $photoService->upload($user, $request->file('photo'));

        return back()->with('success', 'Foto profil berhasil diperbarui dan langsung tampil di seluruh portofolio.');
    }

    public function destroyProfilePhoto(Request $request, ProfilePhotoService $photoService): RedirectResponse
    {
        $photoService->reset($request->user());

        return back()->with('success', 'Foto profil upload telah dihapus dan kembali ke fallback default.');
    }

    public function storeProject(Request $request): RedirectResponse
    {
        $validated = $this->validateProject($request);
        $validated['slug'] = $this->generateUniqueSlug($validated['title']);

        Project::create($validated);

        return back()->with('success', 'Proyek baru berhasil ditambahkan ke database.');
    }

    public function updateProject(Request $request, Project $project): RedirectResponse
    {
        $validated = $this->validateProject($request);

        if ($validated['title'] !== $project->title) {
            $validated['slug'] = $this->generateUniqueSlug($validated['title'], $project->id);
        }

        $project->update($validated);

        return back()->with('success', 'Data proyek dan studi kasus berhasil diperbarui.');
    }

    public function destroyProject(Project $project): RedirectResponse
    {
        $project->delete();

        return back()->with('success', 'Proyek berhasil dihapus.');
    }

    public function toggleMessageRead(ContactMessage $contactMessage): RedirectResponse
    {
        $contactMessage->update([
            'is_read' => ! $contactMessage->is_read,
        ]);

        return back()->with('success', $contactMessage->is_read ? 'Pesan ditandai sudah dibaca.' : 'Pesan ditandai belum dibaca.');
    }

    public function destroyMessage(ContactMessage $contactMessage): RedirectResponse
    {
        $contactMessage->delete();

        return back()->with('success', 'Pesan berhasil dihapus.');
    }

    private function validateProject(Request $request): array
    {
        $data = $request->validate([
            'title' => ['required', 'string', 'min:3', 'max:180'],
            'category' => ['required', 'string', 'in:Web Full-Stack,3D & Visual,System/Automation'],
            'summary' => ['required', 'string', 'max:320'],
            'description' => ['required', 'string', 'max:5000'],
            'problem_statement' => ['nullable', 'string', 'max:5000'],
            'analysis' => ['nullable', 'string', 'max:5000'],
            'development_process' => ['nullable', 'string', 'max:5000'],
            'solution' => ['nullable', 'string', 'max:5000'],
            'pros' => ['nullable', 'array'],
            'pros.*' => ['string', 'max:500'],
            'cons' => ['nullable', 'array'],
            'cons.*' => ['string', 'max:500'],
            'impact' => ['nullable', 'array'],
            'impact.*' => ['string', 'max:500'],
            'tech_stack' => ['required', 'array', 'min:1'],
            'tech_stack.*' => ['string', 'max:60'],
            'highlights' => ['required', 'array', 'min:1'],
            'highlights.*' => ['string', 'max:255'],
            'role' => ['nullable', 'string', 'max:120'],
            'year' => ['required', 'string', 'max:20'],
            'project_date' => ['nullable', 'string', 'max:80'],
            'project_year' => ['nullable', 'string', 'max:20'],
            'duration' => ['nullable', 'string', 'max:80'],
            'repo_url' => ['nullable', 'url', 'max:255'],
            'demo_url' => ['nullable', 'url', 'max:255'],
            'accent_color' => ['required', 'string', 'in:cyan,violet,emerald,amber'],
            'is_featured' => ['boolean'],
            'sort_order' => ['integer', 'min:0', 'max:999'],
        ]);

        $data['is_featured'] = (bool) ($data['is_featured'] ?? false);
        $data['sort_order'] = (int) ($data['sort_order'] ?? 0);

        return $data;
    }

    private function generateUniqueSlug(string $title, ?int $ignoreId = null): string
    {
        $base = Str::slug($title) ?: 'proyek';
        $slug = $base;
        $counter = 2;

        while (Project::where('slug', $slug)->when($ignoreId, fn ($q) => $q->where('id', '!=', $ignoreId))->exists()) {
            $slug = "{$base}-{$counter}";
            $counter++;
        }

        return $slug;
    }
}
