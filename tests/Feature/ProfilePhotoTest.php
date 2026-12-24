<?php

namespace Tests\Feature;

use App\Models\User;
use Database\Seeders\DatabaseSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class ProfilePhotoTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(DatabaseSeeder::class);
    }

    public function test_guest_cannot_upload_or_delete_profile_photo(): void
    {
        $this->post('/admin/profile-photo', [])->assertRedirect('/admin/login');
        $this->delete('/admin/profile-photo')->assertRedirect('/admin/login');
    }

    public function test_admin_can_upload_profile_photo_and_it_is_exposed_globally(): void
    {
        Storage::fake('public');
        $admin = User::where('email', config('portfolio.admin.email'))->firstOrFail();

        $file = UploadedFile::fake()->image('fadel.jpg', 400, 400);

        $this->actingAs($admin)
            ->post('/admin/profile-photo', ['photo' => $file])
            ->assertRedirect()
            ->assertSessionHas('success');

        $admin->refresh();
        $this->assertNotNull($admin->avatar_path);
        Storage::disk('public')->assertExists($admin->avatar_path);

        // Exposed via Inertia shared props
        $this->get('/')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->where('profile.avatar_url', '/storage/'.$admin->avatar_path)
                ->where('profile.avatar_source', 'upload')
            );

        // Exposed via REST API v1 profile endpoint
        $this->getJson('/api/v1/profile')
            ->assertOk()
            ->assertJsonPath('data.avatar_url', '/storage/'.$admin->avatar_path)
            ->assertJsonPath('data.avatar_source', 'upload');

        // Delete / reset restores fallback
        $oldPath = $admin->avatar_path;
        $this->actingAs($admin)
            ->delete('/admin/profile-photo')
            ->assertRedirect()
            ->assertSessionHas('success');

        $admin->refresh();
        $this->assertNull($admin->avatar_path);
        Storage::disk('public')->assertMissing($oldPath);
    }

    public function test_admin_upload_rejects_non_image_files(): void
    {
        Storage::fake('public');
        $admin = User::where('email', config('portfolio.admin.email'))->firstOrFail();

        $badFile = UploadedFile::fake()->create('malicious.php', 10, 'application/x-php');

        $this->actingAs($admin)
            ->post('/admin/profile-photo', ['photo' => $badFile])
            ->assertSessionHasErrors('photo');

        $this->assertNull($admin->fresh()->avatar_path);
    }
}
