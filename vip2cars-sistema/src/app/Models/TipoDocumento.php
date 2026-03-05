<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class TipoDocumento extends Model
{
    use HasFactory;

    protected $fillable = [
        'nombre',
        'longitud'
    ];

    public function clientes()
    {
        return $this->hasMany(Cliente::class);
    }

    public function users()
    {
        return $this->hasMany(User::class);
    }
}