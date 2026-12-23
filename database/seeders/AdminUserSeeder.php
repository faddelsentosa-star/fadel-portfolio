<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class AdminUserSeeder extends Seeder
{
    public function run(): void
    {
        $email = (string) config('portfolio.admin.email', 'faddelsentosa@gmail.com');
        $name = (string) config('portfolio.admin.name', 'Muhammad Fadel Sentosa');
        $password = (string) config('portfolio.admin.password', 'FadelAdmin2026!');

        User::updateOrCreate(
            ['email' => $email],
            [
                'name' => $name,
                'password' => Hash::make($password),
                'email_verified_at' => now(),
            ]
        );
    }
}
