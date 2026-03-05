<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('clientes', function (Blueprint $table) {
            $table->id();

            $table->foreignId('genero_id')->nullable()->constrained('generos');
            $table->foreignId('tipo_documento_id')->constrained('tipo_documentos');

            $table->string('numero_documento')->unique();
            $table->string('nombres');
            $table->string('apellidos');

            $table->string('correo')->nullable();
            $table->string('telefono')->nullable();
            $table->string('telefono_secundario')->nullable();

            $table->string('direccion')->nullable();
            $table->string('departamento')->nullable();
            $table->string('provincia')->nullable();
            $table->string('distrito')->nullable();

            $table->date('fecha_nacimiento')->nullable();
            $table->boolean('activo')->default(true);

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('clientes');
    }
};
