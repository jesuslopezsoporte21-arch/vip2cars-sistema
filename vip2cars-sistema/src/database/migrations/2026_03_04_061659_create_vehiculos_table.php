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
       Schema::create('vehiculos', function (Blueprint $table) {
            $table->id();

            $table->foreignId('cliente_id')
                ->constrained('clientes')
                ->onDelete('cascade');

            $table->foreignId('modelo_id')
                ->constrained('modelos')
                ->onDelete('cascade');

            $table->string('placa')->unique();
            $table->year('anio_fabricacion');

            $table->string('color')->nullable();
            $table->string('vin')->nullable()->unique(); // Número de chasis
            $table->string('motor')->nullable();
            $table->integer('kilometraje')->nullable();

            $table->string('tipo_combustible')->nullable(); // Gasolina, Diesel, GLP
            $table->string('transmision')->nullable(); // Manual, Automática

            $table->boolean('activo')->default(true);

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('vehiculos');
    }
};
