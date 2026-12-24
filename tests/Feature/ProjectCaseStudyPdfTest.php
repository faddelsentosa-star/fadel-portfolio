<?php

namespace Tests\Feature;

use Database\Seeders\DatabaseSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ProjectCaseStudyPdfTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(DatabaseSeeder::class);
    }

    public function test_project_export_pdf_endpoint_returns_valid_pdf_download(): void
    {
        $response = $this->get('/projects/dt-furniture-web-wms/export-pdf');

        $response->assertOk();
        $response->assertHeader('Content-Type', 'application/pdf');
        $this->assertStringContainsString(
            'Studi-Kasus-dt-furniture-web-wms.pdf',
            (string) $response->headers->get('Content-Disposition')
        );

        $content = $response->getContent();
        $this->assertIsString($content);
        $this->assertStringStartsWith('%PDF-', $content);
    }

    public function test_api_v1_project_detail_includes_complete_case_study_fields(): void
    {
        $response = $this->getJson('/api/v1/projects/dt-furniture-web-wms');

        $response->assertOk()
            ->assertJsonPath('status', 'success')
            ->assertJsonStructure([
                'status',
                'message',
                'data' => [
                    'slug',
                    'project_date',
                    'project_year',
                    'duration',
                    'role',
                    'problem_statement',
                    'analysis',
                    'development_process',
                    'solution',
                    'pros',
                    'cons',
                    'impact',
                    'pdf_export_url',
                ],
            ]);

        $data = $response->json('data');
        $this->assertNotEmpty($data['project_date']);
        $this->assertNotEmpty($data['problem_statement']);
        $this->assertNotEmpty($data['analysis']);
        $this->assertNotEmpty($data['development_process']);
        $this->assertNotEmpty($data['solution']);
        $this->assertIsArray($data['pros']);
        $this->assertNotEmpty($data['pros']);
        $this->assertIsArray($data['cons']);
        $this->assertNotEmpty($data['cons']);
    }

    public function test_missing_project_slug_export_pdf_returns_404(): void
    {
        $this->get('/projects/non-existent-slug/export-pdf')->assertNotFound();
    }
}
