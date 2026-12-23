<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('experiences', function (Blueprint $table) {
            $table->id();
            $table->string('title', 180);
            $table->string('organization', 180);
            $table->string('location', 120)->nullable();
            $table->string('category', 50);
            $table->string('period', 80);
            $table->text('description');
            $table->json('highlights');
            $table->json('tags');
            $table->string('accent_color', 30)->default('cyan');
            $table->boolean('is_featured')->default(false);
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();

            $table->index(['category', 'sort_order'], 'experiences_category_sort_idx');
            $table->index(['is_featured', 'sort_order'], 'experiences_featured_sort_idx');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('experiences');
    }
};
