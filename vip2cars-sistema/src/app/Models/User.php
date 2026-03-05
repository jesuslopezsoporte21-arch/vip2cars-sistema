<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

class User extends Authenticatable
{
    /** @use HasFactory<\Database\Factories\UserFactory> */
    use HasFactory, Notifiable;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
   protected $fillable = [
    'rol_id',
    'genero_id',
    'tipo_documento_id',
    'numero_documento',
    'name',
    'email',
    'password',
    'activo'
];

public function rol()
{
    return $this->belongsTo(Rol::class);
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
