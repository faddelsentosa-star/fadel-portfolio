<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Project extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'slug',
        'category',
        'summary',
        'description',
        'problem_statement',
        'analysis',
        'development_process',
        'solution',
        'pros',
        'cons',
        'impact',
        'tech_stack',
        'highlights',
        'role',
        'year',
        'project_date',
        'project_year',
        'duration',
        'repo_url',
        'demo_url',
        'accent_color',
        'is_featured',
        'sort_order',
    ];

    protected function casts(): array
    {
        return [
            'tech_stack' => 'array',
            'highlights' => 'array',
            'pros' => 'array',
            'cons' => 'array',
            'impact' => 'array',
            'is_featured' => 'boolean',
            'sort_order' => 'integer',
        ];
    }
}
