<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('projects', function (Blueprint $table) {
            $table->id();
            $table->string('title', 180);
            $table->string('slug', 200)->unique();
            $table->string('category', 60);
            $table->string('summary', 320);
            $table->text('description');
            $table->json('tech_stack');
            $table->json('highlights');
            $table->string('role', 120)->nullable();
            $table->string('year', 20);
            $table->string('repo_url')->nullable();
            $table->string('demo_url')->nullable();
            $table->string('accent_color', 30)->default('cyan');
            $table->boolean('is_featured')->default(false);
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();

            $table->index(['category', 'sort_order'], 'projects_category_sort_idx');
            $table->index(['is_featured', 'sort_order'], 'projects_featured_sort_idx');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('projects');
    }
};
