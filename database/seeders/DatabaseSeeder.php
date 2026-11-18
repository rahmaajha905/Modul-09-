<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Membuat akun admin
        $this->call([
            AdminUserSeeder::class,
        ]);

        // Membuat akun user
        User::updateOrCreate(
            ['email' => 'user@sipustaka.test'],
            [
                'name' => 'User SiPustaka',
                'password' => Hash::make('User12345!'),
                'role' => 'user',
            ]
        );
    }
}
