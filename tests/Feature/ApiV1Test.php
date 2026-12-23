<?php

namespace Tests\Feature;

use App\Models\ContactMessage;
use App\Models\Project;
use App\Models\User;
use Database\Seeders\DatabaseSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ApiV1Test extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(DatabaseSeeder::class);
    }

    public function test_public_get_endpoints_return_structured_json_and_security_headers(): void
    {
        $profile = $this->getJson('/api/v1/profile');
        $profile->assertOk()
            ->assertHeader('X-Content-Type-Options', 'nosniff')
            ->assertHeader('X-Frame-Options', 'SAMEORIGIN')
            ->assertHeader('Referrer-Policy', 'strict-origin-when-cross-origin')
            ->assertHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()')
            ->assertJson([
                'status' => 'success',
                'data' => [
                    'brand' => 'FADEL.DEV',
                ],
            ])
            ->assertJsonCount(3, 'data.languages')
            ->assertJsonFragment(['code' => 'ID', 'level' => 100])
            ->assertJsonFragment(['code' => 'AR', 'level' => 80])
            ->assertJsonFragment(['code' => 'EN', 'level' => 40]);

        $this->getJson('/api/v1/projects')
            ->assertOk()
            ->assertJsonPath('status', 'success')
            ->assertJsonPath('meta.total', 6)
            ->assertJsonCount(6, 'data');

        $this->getJson('/api/v1/projects?category='.urlencode('3D & Visual'))
            ->assertOk()
            ->assertJsonPath('meta.total', 1)
            ->assertJsonFragment(['slug' => 'futuristic-iot-sofa-3d-showcase']);

        $this->getJson('/api/v1/projects?search=Patisserie')
            ->assertOk()
            ->assertJsonPath('meta.total', 1)
            ->assertJsonFragment(['slug' => 'creme-and-co-patisserie']);

        $this->getJson('/api/v1/projects/dt-furniture-web-wms')
            ->assertOk()
            ->assertJsonPath('status', 'success')
            ->assertJsonPath('data.title', 'DT Furniture Web & WMS');

        $this->getJson('/api/v1/projects/tidak-ada-slug-ini')
            ->assertNotFound()
            ->assertJson(['status' => 'error']);

        $this->getJson('/api/v1/experiences?type=Kerja')
            ->assertOk()
            ->assertJsonPath('status', 'success')
            ->assertJsonPath('meta.total', 4);

        $this->getJson('/api/v1/skills')
            ->assertOk()
            ->assertJsonPath('status', 'success')
            ->assertJsonPath('meta.total_categories', 4)
            ->assertJsonPath('meta.total_languages', 3);

        $this->getJson('/api/v1/progress')
            ->assertOk()
            ->assertJsonPath('status', 'success')
            ->assertJsonPath('data.kpis.total_projects', 6);
    }

    public function test_post_v1_messages_validates_sanitizes_and_enforces_rate_limit(): void
    {
        $this->postJson('/api/v1/messages', [
            'name' => 'A',
            'email' => 'invalid-email',
            'message' => 'short',
        ])
            ->assertUnprocessable()
            ->assertJsonPath('status', 'error')
            ->assertJsonStructure(['status', 'message', 'errors' => ['name', 'email', 'message']]);

        // 4 more valid requests succeed (total 5 requests per minute allowed, counting the failed 422 above)
        for ($i = 1; $i <= 4; $i++) {
            $this->postJson('/api/v1/messages', [
                'name' => "Pengirim {$i}",
                'email' => "USER{$i}@EXAMPLE.COM",
                'subject' => '<b>Diskusi API</b>',
                'message' => "<script>alert(1)</script>Halo Fadel, pesan uji ke-{$i} yang valid.",
            ])
                ->assertCreated()
                ->assertJsonPath('status', 'success')
                ->assertJsonMissing(['ip_address']);
        }

        $this->assertDatabaseHas('contact_messages', [
            'email' => 'user1@example.com',
            'subject' => 'Diskusi API',
            'source' => 'api_v1',
        ]);

        // 6th request within the same minute must return 429 JSON (not HTML)
        $this->postJson('/api/v1/messages', [
            'name' => 'Spammer Test',
            'email' => 'spam@example.com',
            'message' => 'Pesan ke-6 untuk menguji throttle 5,1.',
        ])
            ->assertTooManyRequests()
            ->assertJsonPath('status', 'error');
    }

    public function test_v1_ai_chat_endpoint_returns_structured_fallback_json(): void
    {
        config(['services.gemini.key' => '']);

        $this->postJson('/api/v1/ai-chat', [
            'message' => 'Apa saja proyek terbaik Fadel?',
        ])
            ->assertOk()
            ->assertJsonPath('status', 'success')
            ->assertJsonPath('data.source', 'fallback')
            ->assertJsonStructure(['status', 'message', 'data' => ['reply', 'source']]);
    }

    public function test_admin_api_endpoints_reject_unauthenticated_requests_with_401_json(): void
    {
        // Deliberately send non-Accept-JSON GET requests to verify API never redirects to HTML login page.
        $this->get('/api/v1/auth/me')
            ->assertUnauthorized()
            ->assertJson(['status' => 'error']);

        $this->get('/api/v1/admin/messages')
            ->assertUnauthorized()
            ->assertJson(['status' => 'error']);

        $this->post('/api/v1/admin/projects', [])
            ->assertUnauthorized()
            ->assertJson(['status' => 'error']);
    }

    public function test_sanctum_login_and_admin_crud_workflow(): void
    {
        $adminEmail = (string) config('portfolio.admin.email');
        $adminPassword = (string) config('portfolio.admin.password');

        // Wrong password rejected with 401
        $this->postJson('/api/v1/auth/login', [
            'email' => $adminEmail,
            'password' => 'wrong-password-123',
        ])
            ->assertUnauthorized()
            ->assertJsonPath('status', 'error');

        // Valid login issues Bearer token without leaking sensitive fields
        $login = $this->postJson('/api/v1/auth/login', [
            'email' => $adminEmail,
            'password' => $adminPassword,
            'device_name' => 'phpunit-suite',
        ]);

        $login->assertOk()
            ->assertJsonPath('status', 'success')
            ->assertJsonPath('data.token_type', 'Bearer')
            ->assertJsonMissingPath('data.user.password')
            ->assertJsonMissingPath('data.user.remember_token');

        $token = (string) $login->json('data.token');
        $this->assertNotEmpty($token);

        $headers = ['Authorization' => "Bearer {$token}"];

        // Authenticated /me
        $this->withHeaders($headers)
            ->getJson('/api/v1/auth/me')
            ->assertOk()
            ->assertJsonPath('data.email', $adminEmail);

        // Create Project
        $createRes = $this->withHeaders($headers)
            ->postJson('/api/v1/admin/projects', [
                'title' => 'API v1 Automated Test Project',
                'category' => 'System/Automation',
                'summary' => 'Proyek hasil pengujian otomatis API v1 dengan Sanctum.',
                'description' => 'Deskripsi lengkap proyek yang dibuat lewat endpoint admin API v1.',
                'tech_stack' => ['Laravel 12', 'Sanctum', 'MySQL'],
                'highlights' => ['Bearer Auth Teruji', 'JSON Envelope Konsisten'],
                'role' => 'API Tester',
                'year' => '2026',
                'accent_color' => 'emerald',
                'is_featured' => false,
                'sort_order' => 50,
            ]);

        $createRes->assertCreated()
            ->assertJsonPath('status', 'success')
            ->assertJsonPath('data.title', 'API v1 Automated Test Project');

        $projectId = (int) $createRes->json('data.id');

        // Partial Update Project (PATCH)
        $this->withHeaders($headers)
            ->patchJson("/api/v1/admin/projects/{$projectId}", [
                'title' => 'API v1 Project Updated',
                'is_featured' => true,
            ])
            ->assertOk()
            ->assertJsonPath('data.title', 'API v1 Project Updated')
            ->assertJsonPath('data.is_featured', true);

        // Delete Project
        $this->withHeaders($headers)
            ->deleteJson("/api/v1/admin/projects/{$projectId}")
            ->assertOk()
            ->assertJsonPath('status', 'success');

        $this->assertDatabaseMissing('projects', ['id' => $projectId]);

        // Seed a contact message and test admin inbox endpoints
        $msg = ContactMessage::create([
            'name' => 'Recruiter Demo',
            'email' => 'recruiter@example.com',
            'subject' => 'Interview Invitation',
            'message' => 'Kami tertarik mengundang Fadel untuk sesi diskusi teknis.',
            'source' => 'api_v1',
        ]);

        $this->withHeaders($headers)
            ->getJson('/api/v1/admin/messages')
            ->assertOk()
            ->assertJsonPath('meta.total', 1)
            ->assertJsonPath('meta.unread_count', 1);

        $this->withHeaders($headers)
            ->patchJson("/api/v1/admin/messages/{$msg->id}/read", ['is_read' => true])
            ->assertOk()
            ->assertJsonPath('data.is_read', true);

        $this->withHeaders($headers)
            ->deleteJson("/api/v1/admin/messages/{$msg->id}")
            ->assertOk();

        $this->assertDatabaseMissing('contact_messages', ['id' => $msg->id]);

        // Logout revokes token cleanly
        $this->withHeaders($headers)
            ->postJson('/api/v1/auth/logout')
            ->assertOk()
            ->assertJsonPath('status', 'success');

        $this->assertSame(0, User::where('email', $adminEmail)->firstOrFail()->tokens()->count());
    }
}
