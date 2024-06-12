<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Project;
use App\Models\Priority;
use App\Models\Position;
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

        Priority::factory()->create([
            'id' => 1,
            'name' => 'Low',
        ]);

        Priority::factory()->create([
            'id' => 2,
            'name' => 'Medium',
        ]);

        Priority::factory()->create([
            'id' => 3,
            'name' => 'High',
        ]);

        Position::factory()->create([
            'id' => 1,
            'name' => 'Junior-разработчик',
            'priority_id' => '1',
        ]);

        Position::factory()->create([
            'id' => 2,
            'name' => 'Middle-разработчик',
            'priority_id' => '2',
        ]);

        Position::factory()->create([
            'id' => 3,
            'name' => 'Senior-разработчик',
            'priority_id' => '3',
        ]);

        User::factory()->create([
            'id' => 1,
            'name' => 'Denis',
            'email' => 'dan@gmail.com',
            'password' => bcrypt('ched5151!'),
            'role' => 'admin',
            'position_id' => 1,
            'email_verified_at' => time()
        ]);

        // User::factory()->create([
        //     'id' => 2,
        //     'name' => 'Dan',
        //     'email' => 'denis@gmail.com',
        //     'password' => bcrypt('ched5151!'),
        //     'email_verified_at' => time()
        // ]);

    }
}
