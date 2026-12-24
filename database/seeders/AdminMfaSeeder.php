<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class AdminMfaSeeder extends Seeder
{
    public function run(): void
    {
        $defaultPin = (string) config('portfolio.admin.security_pin', '202601');

        User::query()->each(function (User $user) use ($defaultPin): void {
            $dirty = false;

            if (empty($user->mfa_mode)) {
                $user->mfa_mode = '3fa';
                $dirty = true;
            }

            if (empty($user->security_pin_hash)) {
                $user->security_pin_hash = Hash::make($defaultPin);
                $dirty = true;
            }

            if ($dirty) {
                $user->save();
            }
        });
    }
}
