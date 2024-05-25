<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Project;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();

        User::factory()->create([
            'id' => 1,
            'name' => 'Denis',
            'email' => 'dan@gmail.com',
            'password' => bcrypt('ched5151!'),
            'email_verified_at' => time()
        ]);

        User::factory()->create([
            'id' => 2,
            'name' => 'Dan',
            'email' => 'denis@gmail.com',
            'password' => bcrypt('ched5151!'),
            'email_verified_at' => time()
        ]);

    }
}
