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

        $user = User::updateOrCreate(
            ['email' => $email],
            [
                'name' => $name,
                'password' => Hash::make($password),
                'email_verified_at' => now(),
            ]
        );

        $dirty = false;
        if (empty($user->mfa_mode)) {
            $user->mfa_mode = '3fa';
            $dirty = true;
        }
        if (empty($user->security_pin_hash)) {
            $defaultPin = (string) config('portfolio.admin.security_pin', '202601');
            $user->security_pin_hash = Hash::make($defaultPin);
            $dirty = true;
        }
        if ($dirty) {
            $user->save();
        }
    }
}
