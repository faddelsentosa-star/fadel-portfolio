<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ContactMessage;
use App\Models\Project;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class AdminDashboardController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Dashboard', [
            'projects' => Project::query()->orderBy('sort_order')->orderByDesc('id')->get(),
            'messages' => ContactMessage::query()->latest()->limit(100)->get(),
            'stats' => [
                'totalProjects' => Project::count(),
                'featuredProjects' => Project::where('is_featured', true)->count(),
                'totalMessages' => ContactMessage::count(),
                'unreadMessages' => ContactMessage::where('is_read', false)->count(),
            ],
        ]);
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

        return back()->with('success', 'Data proyek berhasil diperbarui.');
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
            'tech_stack' => ['required', 'array', 'min:1'],
            'tech_stack.*' => ['string', 'max:60'],
            'highlights' => ['required', 'array', 'min:1'],
            'highlights.*' => ['string', 'max:255'],
            'role' => ['nullable', 'string', 'max:120'],
            'year' => ['required', 'string', 'max:20'],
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
