<?php

namespace App\Http\Requests\Api\V1;

use Illuminate\Foundation\Http\FormRequest;

class StoreProjectRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    protected function prepareForValidation(): void
    {
        $sanitized = [];
        foreach (['title', 'summary', 'description', 'role', 'year'] as $field) {
            if (is_string($this->input($field))) {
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
        ];
    }
}
