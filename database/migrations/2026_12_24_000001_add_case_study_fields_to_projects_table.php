<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('projects', function (Blueprint $table) {
            if (! Schema::hasColumn('projects', 'project_date')) {
                $table->string('project_date', 80)->nullable()->after('year');
            }
            if (! Schema::hasColumn('projects', 'project_year')) {
                $table->string('project_year', 20)->nullable()->after('project_date');
            }
            if (! Schema::hasColumn('projects', 'duration')) {
                $table->string('duration', 80)->nullable()->after('project_year');
            }
            if (! Schema::hasColumn('projects', 'problem_statement')) {
                $table->text('problem_statement')->nullable()->after('description');
            }
            if (! Schema::hasColumn('projects', 'analysis')) {
                $table->text('analysis')->nullable()->after('problem_statement');
            }
            if (! Schema::hasColumn('projects', 'development_process')) {
                $table->text('development_process')->nullable()->after('analysis');
            }
            if (! Schema::hasColumn('projects', 'solution')) {
                $table->text('solution')->nullable()->after('development_process');
            }
            if (! Schema::hasColumn('projects', 'pros')) {
                $table->json('pros')->nullable()->after('solution');
            }
            if (! Schema::hasColumn('projects', 'cons')) {
                $table->json('cons')->nullable()->after('pros');
            }
            if (! Schema::hasColumn('projects', 'impact')) {
                $table->json('impact')->nullable()->after('cons');
            }
        });
    }

    public function down(): void
    {
        Schema::table('projects', function (Blueprint $table) {
            $columns = [
                'project_date',
                'project_year',
                'duration',
                'problem_statement',
                'analysis',
                'development_process',
                'solution',
                'pros',
                'cons',
                'impact',
            ];
            foreach ($columns as $col) {
                if (Schema::hasColumn('projects', $col)) {
                    $table->dropColumn($col);
                }
            }
        });
    }
};
