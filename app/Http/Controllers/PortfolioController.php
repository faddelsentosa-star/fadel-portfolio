<?php

namespace App\Http\Controllers;

use App\Models\Experience;
use App\Models\Project;
use Inertia\Inertia;
use Inertia\Response;

class PortfolioController extends Controller
{
    public function home(): Response
    {
        return Inertia::render('Home', [
            'featuredProjects' => Project::query()
                ->where('is_featured', true)
                ->orderBy('sort_order')
                ->limit(4)
                ->get(),
            'featuredExperiences' => Experience::query()
                ->where('is_featured', true)
                ->orderBy('sort_order')
                ->limit(4)
                ->get(),
            'stats' => [
                'projectCount' => Project::count(),
                'experienceCount' => Experience::count(),
                'techCount' => 17,
            ],
        ]);
    }

    public function about(): Response
    {
        return Inertia::render('About', [
            'projectCount' => Project::count(),
            'experienceCount' => Experience::count(),
        ]);
    }

    public function experience(): Response
    {
        return Inertia::render('Experience', [
            'experiences' => Experience::query()
                ->orderBy('sort_order')
                ->get(),
        ]);
    }

    public function skills(): Response
    {
        return Inertia::render('Skills');
    }

    public function progress(): Response
    {
        return Inertia::render('Progress', [
            'projectCount' => Project::count(),
        ]);
    }

    public function projects(): Response
    {
        return Inertia::render('Projects', [
            'projects' => Project::query()
                ->orderBy('sort_order')
                ->orderByDesc('id')
                ->get(),
        ]);
    }

    public function contact(): Response
    {
        return Inertia::render('Contact');
    }
}
