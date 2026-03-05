<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Cliente extends Model
{
    use HasFactory;

    protected $fillable = [
        'genero_id',
        'tipo_documento_id',
        'numero_documento',
        'nombres',
        'apellidos',
        'correo',
        'telefono',
        'telefono_secundario',
        'direccion',
        'departamento',
        'provincia',
        'distrito',
        'fecha_nacimiento',
        'activo'
    ];

    public function vehiculos()
    {
        return $this->hasMany(Vehiculo::class);
    }

    public function genero()
    {
        return $this->belongsTo(Genero::class);
    }

    public function tipoDocumento()
    {
        return $this->belongsTo(TipoDocumento::class);
    }
}