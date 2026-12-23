<?php

namespace App\Http\Resources\V1;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin \App\Models\Experience */
class ExperienceResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'organization' => $this->organization,
            'location' => $this->location,
            'category' => $this->category,
            'period' => $this->period,
            'description' => $this->description,
            'highlights' => $this->highlights ?? [],
            'tags' => $this->tags ?? [],
            'accent_color' => $this->accent_color,
            'is_featured' => (bool) $this->is_featured,
            'sort_order' => (int) $this->sort_order,
        ];
    }
}
