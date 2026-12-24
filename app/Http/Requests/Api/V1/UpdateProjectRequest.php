<?php

namespace App\Http\Requests\Api\V1;

use Illuminate\Foundation\Http\FormRequest;

class UpdateProjectRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    protected function prepareForValidation(): void
    {
        $sanitized = [];
        foreach ([
            'title',
            'summary',
            'description',
            'role',
            'year',
            'project_date',
            'project_year',
            'duration',
            'problem_statement',
            'analysis',
            'development_process',
            'solution',
        ] as $field) {
            if ($this->has($field) && is_string($this->input($field))) {
                $sanitized[$field] = trim(strip_tags($this->input($field)));
            }
        }
        if ($sanitized !== []) {
            $this->merge($sanitized);
        }
    }

    public function rules(): array
    {
        return [
            'title' => ['sometimes', 'required', 'string', 'min:3', 'max:180'],
            'category' => ['sometimes', 'required', 'string', 'in:Web Full-Stack,3D & Visual,System/Automation'],
            'summary' => ['sometimes', 'required', 'string', 'max:320'],
            'description' => ['sometimes', 'required', 'string', 'max:5000'],
            'problem_statement' => ['sometimes', 'nullable', 'string', 'max:5000'],
            'analysis' => ['sometimes', 'nullable', 'string', 'max:5000'],
            'development_process' => ['sometimes', 'nullable', 'string', 'max:5000'],
            'solution' => ['sometimes', 'nullable', 'string', 'max:5000'],
            'pros' => ['sometimes', 'nullable', 'array'],
            'pros.*' => ['string', 'max:500'],
            'cons' => ['sometimes', 'nullable', 'array'],
            'cons.*' => ['string', 'max:500'],
            'impact' => ['sometimes', 'nullable', 'array'],
            'impact.*' => ['string', 'max:500'],
            'tech_stack' => ['sometimes', 'required', 'array', 'min:1'],
            'tech_stack.*' => ['string', 'max:60'],
            'highlights' => ['sometimes', 'required', 'array', 'min:1'],
            'highlights.*' => ['string', 'max:255'],
            'role' => ['sometimes', 'nullable', 'string', 'max:120'],
            'year' => ['sometimes', 'required', 'string', 'max:20'],
            'project_date' => ['sometimes', 'nullable', 'string', 'max:80'],
            'project_year' => ['sometimes', 'nullable', 'string', 'max:20'],
            'duration' => ['sometimes', 'nullable', 'string', 'max:80'],
            'repo_url' => ['sometimes', 'nullable', 'url', 'max:255'],
            'demo_url' => ['sometimes', 'nullable', 'url', 'max:255'],
            'accent_color' => ['sometimes', 'required', 'string', 'in:cyan,violet,emerald,amber'],
            'is_featured' => ['sometimes', 'boolean'],
            'sort_order' => ['sometimes', 'integer', 'min:0', 'max:999'],
        ];
    }
}
