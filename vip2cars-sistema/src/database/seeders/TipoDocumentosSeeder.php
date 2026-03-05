<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class TipoDocumentosSeeder extends Seeder
{
    public function run()
    {
        DB::table('tipo_documentos')->insert([
            ['nombre' => 'DNI', 'longitud' => 8],
            ['nombre' => 'RUC', 'longitud' => 11],
            ['nombre' => 'Carnet de Extranjería', 'longitud' => 12],
            ['nombre' => 'Pasaporte', 'longitud' => 12],
        ]);
    }
}
