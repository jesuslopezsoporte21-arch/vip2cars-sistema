<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Vehiculo extends Model
{
    use HasFactory;

    protected $fillable = [
        'cliente_id',
        'modelo_id',
        'placa',
        'anio_fabricacion',
        'color',
        'vin',
        'motor',
        'kilometraje',
        'tipo_combustible',
        'transmision',
        'activo'
    ];

    public function cliente()
    {
        return $this->belongsTo(Cliente::class);
    }

    public function modelo()
    {
        return $this->belongsTo(Modelo::class);
    }
}