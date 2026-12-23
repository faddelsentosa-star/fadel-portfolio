<?php

namespace Tests\Feature;

use App\Models\ContactMessage;
use App\Models\Project;
use App\Models\User;
use Database\Seeders\DatabaseSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class PortfolioTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(DatabaseSeeder::class);
    }

    public function test_all_public_inertia_pages_render_successfully(): void
    {
        $this->get('/')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Home')
                ->has('featuredProjects', 4)
                ->has('featuredExperiences', 4)
            );

        $this->get('/about')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page->component('About'));

        $this->get('/pengalaman')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Experience')
                ->has('experiences', 6)
            );

        $this->get('/skill')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page->component('Skills'));

        $this->get('/progres')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Progress')
                ->where('projectCount', 6)
            );

        $this->get('/proyek')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Projects')
                ->has('projects', 6)
            );

        $this->get('/kontak')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page->component('Contact'));
    }

    public function test_contact_page_form_stores_message_in_database(): void
    {
        $response = $this->post('/kontak', [
            'name' => 'Budi Santoso',
            'email' => 'budi@example.com',
            'subject' => 'Kolaborasi Proyek Web',
            'message' => 'Halo Fadel, saya tertarik berdiskusi tentang proyek sistem inventori.',
        ]);

        $response->assertRedirect();
        $response->assertSessionHas('success');

        $this->assertDatabaseHas('contact_messages', [
            'email' => 'budi@example.com',
            'subject' => 'Kolaborasi Proyek Web',
            'source' => 'contact_page',
        ]);
    }

    public function test_footer_api_message_endpoint_validates_and_stores_message(): void
    {
        $this->postJson('/api/messages', [
            'name' => 'A',
            'email' => 'not-an-email',
            'message' => 'Hi',
        ])->assertUnprocessable();

        $this->postJson('/api/messages', [
            'name' => 'Siti Aminah',
            'email' => 'siti@example.com',
            'message' => 'Halo dari form footer website portofolio!',
        ])
            ->assertCreated()
            ->assertJson([
                'status' => 'ok',
            ]);

        $this->assertDatabaseHas('contact_messages', [
            'email' => 'siti@example.com',
            'source' => 'footer_form',
        ]);
    }

    public function test_ai_chat_endpoint_returns_accurate_fallback_when_api_key_missing(): void
    {
        config(['services.gemini.key' => '']);

        $this->postJson('/api/ai-chat', [
            'message' => 'Skill teknis dan kemampuan bahasa Fadel apa saja?',
        ])
            ->assertOk()
            ->assertJsonStructure(['reply', 'source'])
            ->assertJson([
                'source' => 'fallback',
            ])
            ->assertSee('Bahasa Indonesia')
            ->assertSee('Bahasa Arab')
            ->assertSee('Bahasa Inggris');
    }

    public function test_admin_routes_require_authentication_and_support_project_crud(): void
    {
        $this->get('/admin')->assertRedirect('/admin/login');

        $admin = User::where('email', config('portfolio.admin.email'))->firstOrFail();

        $this->actingAs($admin)
            ->get('/admin')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Admin/Dashboard')
                ->has('projects', 6)
            );

        $this->actingAs($admin)
            ->post('/admin/projects', [
                'title' => 'Proyek Test Otomatis',
                'category' => 'Web Full-Stack',
                'summary' => 'Ringkasan proyek untuk pengujian automated test.',
                'description' => 'Deskripsi lengkap proyek hasil uji fitur admin CRUD.',
                'tech_stack' => ['Laravel 12', 'React'],
                'highlights' => ['CRUD teruji otomatis'],
                'year' => '2026',
                'accent_color' => 'cyan',
                'is_featured' => false,
                'sort_order' => 99,
            ])
            ->assertRedirect();

        $created = Project::where('title', 'Proyek Test Otomatis')->firstOrFail();

        $this->actingAs($admin)
            ->put("/admin/projects/{$created->id}", [
                'title' => 'Proyek Test Diperbarui',
                'category' => 'System/Automation',
                'summary' => 'Ringkasan setelah diperbarui.',
                'description' => 'Deskripsi setelah diperbarui.',
                'tech_stack' => ['n8n', 'PHP'],
                'highlights' => ['Update berhasil'],
                'year' => '2026',
                'accent_color' => 'emerald',
                'is_featured' => true,
                'sort_order' => 10,
            ])
            ->assertRedirect();

        $this->assertDatabaseHas('projects', ['title' => 'Proyek Test Diperbarui']);

        $this->actingAs($admin)
            ->delete("/admin/projects/{$created->id}")
            ->assertRedirect();

        $this->assertDatabaseMissing('projects', ['id' => $created->id]);

        $msg = ContactMessage::create([
            'name' => 'Tester',
            'email' => 'tester@example.com',
            'subject' => 'Halo Admin',
            'message' => 'Pesan untuk pengujian toggle read.',
            'source' => 'contact_page',
        ]);

        $this->actingAs($admin)
            ->patch("/admin/messages/{$msg->id}/toggle-read")
            ->assertRedirect();

        $this->assertTrue($msg->fresh()->is_read);
    }
}
