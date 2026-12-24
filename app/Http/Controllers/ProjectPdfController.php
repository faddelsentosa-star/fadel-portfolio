<?php

namespace App\Http\Controllers;

use App\Models\Project;
use App\Services\ProfilePhotoService;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Http\Response;

class ProjectPdfController extends Controller
{
    public function export(string $slug, ProfilePhotoService $photoService): Response
    {
        $project = Project::query()->where('slug', $slug)->firstOrFail();

        $owner = config('portfolio.owner', []);
        $avatarDataUri = $photoService->getLocalDataUri();

        $tempDir = sys_get_temp_dir();

        $pdf = Pdf::loadView('pdf.project-case-study', [
            'project' => $project,
            'owner' => $owner,
            'avatarDataUri' => $avatarDataUri,
            'generatedAt' => now()->timezone('Asia/Jakarta')->format('d M Y, H:i').' WIB',
        ])
            ->setOption([
                'tempDir' => $tempDir,
                'fontDir' => $tempDir,
                'fontCache' => $tempDir,
            ])
            ->setPaper('a4', 'portrait');

        $filename = 'Studi-Kasus-'.$project->slug.'.pdf';

        return $pdf->download($filename);
    }
}
