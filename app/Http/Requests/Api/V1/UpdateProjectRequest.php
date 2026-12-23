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
        foreach (['title', 'summary', 'description', 'role', 'year'] as $field) {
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
            'tech_stack' => ['sometimes', 'required', 'array', 'min:1'],
            'tech_stack.*' => ['string', 'max:60'],
            'highlights' => ['sometimes', 'required', 'array', 'min:1'],
            'highlights.*' => ['string', 'max:255'],
            'role' => ['sometimes', 'nullable', 'string', 'max:120'],
            'year' => ['sometimes', 'required', 'string', 'max:20'],
            'repo_url' => ['sometimes', 'nullable', 'url', 'max:255'],
            'demo_url' => ['sometimes', 'nullable', 'url', 'max:255'],
            'accent_color' => ['sometimes', 'required', 'string', 'in:cyan,violet,emerald,amber'],
            'is_featured' => ['sometimes', 'boolean'],
            'sort_order' => ['sometimes', 'integer', 'min:0', 'max:999'],
        ];
    }
}
