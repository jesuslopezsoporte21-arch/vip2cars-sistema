<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

class UsersSeeder extends Seeder
{
    public function run()
    {
        DB::table('users')->insert([
            [
                'rol_id' => 1, // Administrador
                'genero_id' => 1, // Masculino 
                'tipo_documento_id' => 1, // DNI
                'numero_documento' => '12345678',
                'name' => 'Administrador',
                'email' => 'admin@vip2cars.com',
                'password' => Hash::make('admin123'),
                'activo' => true,
                'created_at' => now(),
                'updated_at' => now()
            ]
        ]);
    }
}