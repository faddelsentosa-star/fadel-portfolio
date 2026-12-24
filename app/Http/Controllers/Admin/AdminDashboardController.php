<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ContactMessage;
use App\Models\Project;
use App\Services\ProfilePhotoService;
use App\Services\TotpService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class AdminDashboardController extends Controller
{
    public const SESSION_TOTP_SETUP_SECRET = 'mfa_totp_setup_secret';

    public function index(
        Request $request,
        ProfilePhotoService $photoService,
        TotpService $totpService
    ): Response {
        $user = $request->user();
        $setupSecret = $request->session()->get(self::SESSION_TOTP_SETUP_SECRET);
        $pendingTotp = null;

        if (is_string($setupSecret) && $setupSecret !== '') {
            $uri = $totpService->getOtpAuthUri($user->email, $setupSecret);
            $pendingTotp = [
                'secret' => $setupSecret,
                'qr_svg' => $totpService->renderQrSvg($uri, 210),
            ];
        }

        return Inertia::render('Admin/Dashboard', [
            'projects' => Project::query()->orderBy('sort_order')->orderByDesc('id')->get(),
            'messages' => ContactMessage::query()->latest()->limit(100)->get(),
            'profilePhoto' => $photoService->resolveInfo(),
            'mfa' => [
                'mfa_mode' => ($user->mfa_mode ?: '3fa') === '2fa' ? '2fa' : '3fa',
                'totp_enabled' => $user->hasTotpEnabled(),
                'is_default_pin' => $user->isUsingDefaultPin(),
                'recovery_codes_count' => count($user->mfa_recovery_codes ?? []),
                'pending_totp' => $pendingTotp,
                'fresh_recovery_codes' => $request->session()->get('fresh_recovery_codes'),
            ],
            'stats' => [
                'totalProjects' => Project::count(),
                'featuredProjects' => Project::where('is_featured', true)->count(),
                'totalMessages' => ContactMessage::count(),
                'unreadMessages' => ContactMessage::where('is_read', false)->count(),
            ],
        ]);
    }

    public function updateMfaMode(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'mfa_mode' => ['required', 'string', 'in:2fa,3fa'],
        ], [
            'mfa_mode.in' => 'Mode keamanan harus berupa 2fa atau 3fa.',
        ]);

        $user = $request->user();
        $user->update(['mfa_mode' => $data['mfa_mode']]);

        $label = $data['mfa_mode'] === '2fa'
            ? '2 Langkah (Password + Email OTP)'
            : '3 Langkah (Password + Email OTP + PIN / Authenticator)';

        return back()->with('success', "Mode keamanan login diubah ke {$label}.");
    }

    public function updateSecurityPin(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'current_password' => ['required', 'string'],
            'pin' => ['required', 'string', 'regex:/^\d{6}$/', 'confirmed'],
        ], [
            'current_password.required' => 'Password saat ini wajib diisi.',
            'pin.required' => 'Security PIN baru wajib diisi.',
            'pin.regex' => 'Security PIN harus terdiri dari tepat 6 digit angka.',
            'pin.confirmed' => 'Konfirmasi Security PIN tidak cocok.',
        ]);

        $user = $request->user();

        if (! Hash::check($data['current_password'], $user->password)) {
            return back()->withErrors([
                'current_password' => 'Password saat ini tidak sesuai.',
            ]);
        }

        $user->update([
            'security_pin_hash' => Hash::make($data['pin']),
        ]);

        return back()->with('success', 'Security PIN 6 digit berhasil diperbarui.');
    }

    public function startTotpSetup(Request $request, TotpService $totpService): RedirectResponse
    {
        $secret = $totpService->generateSecret(20);
        $request->session()->put(self::SESSION_TOTP_SETUP_SECRET, $secret);

        return back()->with('success', 'Scan QR Code atau salin kunci manual ke Google Authenticator / Authy, lalu masukkan 6 digit kode konfirmasi.');
    }

    public function cancelTotpSetup(Request $request): RedirectResponse
    {
        $request->session()->forget(self::SESSION_TOTP_SETUP_SECRET);

        return back()->with('success', 'Aktivasi Authenticator App dibatalkan.');
    }

    public function confirmTotpSetup(Request $request, TotpService $totpService): RedirectResponse
    {
        $secret = $request->session()->get(self::SESSION_TOTP_SETUP_SECRET);
        if (! is_string($secret) || $secret === '') {
            return back()->withErrors([
                'totp_code' => 'Sesi setup Authenticator tidak ditemukan. Klik Aktifkan kembali.',
            ]);
        }

        $data = $request->validate([
            'totp_code' => ['required', 'string', 'regex:/^\d{6}$/'],
        ], [
            'totp_code.required' => 'Kode 6 digit dari aplikasi Authenticator wajib diisi.',
            'totp_code.regex' => 'Kode Authenticator harus 6 digit angka.',
        ]);

        if (! $totpService->verify($secret, $data['totp_code'], 1)) {
            return back()->withErrors([
                'totp_code' => 'Kode Authenticator tidak valid. Pastikan waktu perangkat sinkron.',
            ]);
        }

        $recovery = $totpService->generateRecoveryCodes(8);

        $user = $request->user();
        $user->forceFill([
            'totp_secret' => $secret,
            'totp_enabled_at' => now(),
            'mfa_recovery_codes' => $recovery['hashes'],
        ])->save();

        $request->session()->forget(self::SESSION_TOTP_SETUP_SECRET);
        $request->session()->flash('fresh_recovery_codes', $recovery['plain']);

        return back()->with('success', 'Authenticator App (TOTP) aktif! Simpan 8 Recovery Codes di tempat yang aman.');
    }

    public function disableTotp(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'current_password' => ['required', 'string'],
        ], [
            'current_password.required' => 'Konfirmasi password wajib diisi untuk menonaktifkan Authenticator.',
        ]);

        $user = $request->user();
        if (! Hash::check($data['current_password'], $user->password)) {
            return back()->withErrors([
                'disable_totp_password' => 'Password saat ini tidak sesuai.',
            ]);
        }

        $user->forceFill([
            'totp_secret' => null,
            'totp_enabled_at' => null,
            'mfa_recovery_codes' => null,
        ])->save();

        $request->session()->forget(self::SESSION_TOTP_SETUP_SECRET);

        return back()->with('success', 'Authenticator App dinonaktifkan. Langkah 3 kembali menggunakan Security PIN.');
    }

    public function updateProfilePhoto(Request $request, ProfilePhotoService $photoService): RedirectResponse
    {
        $request->validate([
            'photo' => ['required', 'image', 'mimes:jpg,jpeg,png,webp', 'max:3072'],
        ], [
            'photo.required' => 'Silakan pilih file foto terlebih dahulu.',
            'photo.image' => 'File yang diunggah harus berupa gambar valid.',
            'photo.mimes' => 'Format foto harus JPG, JPEG, PNG, atau WebP.',
            'photo.max' => 'Ukuran maksimal foto profil adalah 3MB.',
        ]);

        $user = $request->user();
        $photoService->upload($user, $request->file('photo'));

        return back()->with('success', 'Foto profil berhasil diperbarui dan langsung tampil di seluruh portofolio.');
    }

    public function destroyProfilePhoto(Request $request, ProfilePhotoService $photoService): RedirectResponse
    {
        $photoService->reset($request->user());

        return back()->with('success', 'Foto profil upload telah dihapus dan kembali ke fallback default.');
    }

    public function storeProject(Request $request): RedirectResponse
    {
        $validated = $this->validateProject($request);
        $validated['slug'] = $this->generateUniqueSlug($validated['title']);

        Project::create($validated);

        return back()->with('success', 'Proyek baru berhasil ditambahkan ke database.');
    }

    public function updateProject(Request $request, Project $project): RedirectResponse
    {
        $validated = $this->validateProject($request);

        if ($validated['title'] !== $project->title) {
            $validated['slug'] = $this->generateUniqueSlug($validated['title'], $project->id);
        }

        $project->update($validated);

        return back()->with('success', 'Data proyek dan studi kasus berhasil diperbarui.');
    }

    public function destroyProject(Project $project): RedirectResponse
    {
        $project->delete();

        return back()->with('success', 'Proyek berhasil dihapus.');
    }

    public function toggleMessageRead(ContactMessage $contactMessage): RedirectResponse
    {
        $contactMessage->update([
            'is_read' => ! $contactMessage->is_read,
        ]);

        return back()->with('success', $contactMessage->is_read ? 'Pesan ditandai sudah dibaca.' : 'Pesan ditandai belum dibaca.');
    }

    public function destroyMessage(ContactMessage $contactMessage): RedirectResponse
    {
        $contactMessage->delete();

        return back()->with('success', 'Pesan berhasil dihapus.');
    }

    private function validateProject(Request $request): array
    {
        $data = $request->validate([
            'title' => ['required', 'string', 'min:3', 'max:180'],
            'category' => ['required', 'string', 'in:Web Full-Stack,3D & Visual,System/Automation'],
            'summary' => ['required', 'string', 'max:320'],
            'description' => ['required', 'string', 'max:5000'],
            'problem_statement' => ['nullable', 'string', 'max:5000'],
            'analysis' => ['nullable', 'string', 'max:5000'],
            'development_process' => ['nullable', 'string', 'max:5000'],
            'solution' => ['nullable', 'string', 'max:5000'],
            'pros' => ['nullable', 'array'],
            'pros.*' => ['string', 'max:500'],
            'cons' => ['nullable', 'array'],
            'cons.*' => ['string', 'max:500'],
            'impact' => ['nullable', 'array'],
            'impact.*' => ['string', 'max:500'],
            'tech_stack' => ['required', 'array', 'min:1'],
            'tech_stack.*' => ['string', 'max:60'],
            'highlights' => ['required', 'array', 'min:1'],
            'highlights.*' => ['string', 'max:255'],
            'role' => ['nullable', 'string', 'max:120'],
            'year' => ['required', 'string', 'max:20'],
            'project_date' => ['nullable', 'string', 'max:80'],
            'project_year' => ['nullable', 'string', 'max:20'],
            'duration' => ['nullable', 'string', 'max:80'],
            'repo_url' => ['nullable', 'url', 'max:255'],
            'demo_url' => ['nullable', 'url', 'max:255'],
            'accent_color' => ['required', 'string', 'in:cyan,violet,emerald,amber'],
            'is_featured' => ['boolean'],
            'sort_order' => ['integer', 'min:0', 'max:999'],
        ]);

        $data['is_featured'] = (bool) ($data['is_featured'] ?? false);
        $data['sort_order'] = (int) ($data['sort_order'] ?? 0);

        return $data;
    }

    private function generateUniqueSlug(string $title, ?int $ignoreId = null): string
    {
        $base = Str::slug($title) ?: 'proyek';
        $slug = $base;
        $counter = 2;

        while (Project::where('slug', $slug)->when($ignoreId, fn ($q) => $q->where('id', '!=', $ignoreId))->exists()) {
            $slug = "{$base}-{$counter}";
            $counter++;
        }

        return $slug;
    }
}
