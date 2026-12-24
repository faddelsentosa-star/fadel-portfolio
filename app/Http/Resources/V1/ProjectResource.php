<?php

namespace App\Http\Resources\V1;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin \App\Models\Project */
class ProjectResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'slug' => $this->slug,
            'category' => $this->category,
            'summary' => $this->summary,
            'description' => $this->description,
            'problem_statement' => $this->problem_statement,
            'analysis' => $this->analysis,
            'development_process' => $this->development_process,
            'solution' => $this->solution,
            'pros' => $this->pros ?? [],
            'cons' => $this->cons ?? [],
            'impact' => $this->impact ?? [],
            'tech_stack' => $this->tech_stack ?? [],
            'highlights' => $this->highlights ?? [],
            'role' => $this->role,
            'year' => $this->year,
            'project_date' => $this->project_date,
            'project_year' => $this->project_year,
            'duration' => $this->duration,
            'repo_url' => $this->repo_url,
            'demo_url' => $this->demo_url,
            'pdf_export_url' => url('/projects/'.$this->slug.'/export-pdf'),
            'accent_color' => $this->accent_color,
            'is_featured' => (bool) $this->is_featured,
            'sort_order' => (int) $this->sort_order,
            'created_at' => $this->created_at?->toIso8601String(),
            'updated_at' => $this->updated_at?->toIso8601String(),
        ];
    }
}
