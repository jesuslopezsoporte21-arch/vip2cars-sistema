<?php
// routes/web.php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\RolController;
use App\Http\Controllers\GeneroController;
use App\Http\Controllers\TipoDocumentoController;
use App\Http\Controllers\MarcaController;
use App\Http\Controllers\ModeloController;
use App\Http\Controllers\AuditLogController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\ClienteController; 
use App\Http\Controllers\VehiculoController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia; 

Route::get('/', function () {
    return redirect()->route('login');
});

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');
   
    // ============ RUTAS DE VEHÍCULOS ============
    Route::get('/vehiculos/marca', [MarcaController::class, 'index'])->name('vehiculos.marca');
    Route::post('/marcas', [MarcaController::class, 'store'])->name('marcas.store');
    Route::put('/marcas/{id}', [MarcaController::class, 'update'])->name('marcas.update');
    Route::delete('/marcas/{id}', [MarcaController::class, 'destroy'])->name('marcas.destroy');

    Route::get('/vehiculos/modelo', [ModeloController::class, 'index'])->name('vehiculos.modelo');
    Route::post('/modelos', [ModeloController::class, 'store'])->name('modelos.store');
    Route::put('/modelos/{id}', [ModeloController::class, 'update'])->name('modelos.update');
    Route::delete('/modelos/{id}', [ModeloController::class, 'destroy'])->name('modelos.destroy');
    
    Route::get('/vehiculos/vehiculo', function () {
        return Inertia::render('Vehiculos/Vehiculo');
    })->name('vehiculos.vehiculo');
    
    // ============ RUTAS DE CONFIGURACIÓN ============
    // Roles
    Route::get('/configuracion/roles', [RolController::class, 'index'])->name('configuracion.roles');
    Route::post('/roles', [RolController::class, 'store'])->name('roles.store');
    Route::put('/roles/{id}', [RolController::class, 'update'])->name('roles.update');
    Route::delete('/roles/{id}', [RolController::class, 'destroy'])->name('roles.destroy');

    // Géneros
    Route::get('/configuracion/genero', [GeneroController::class, 'index'])->name('configuracion.genero');
    Route::post('/generos', [GeneroController::class, 'store'])->name('generos.store');
    Route::put('/generos/{id}', [GeneroController::class, 'update'])->name('generos.update');
    Route::delete('/generos/{id}', [GeneroController::class, 'destroy'])->name('generos.destroy');
 
    // Tipos de Documento
    Route::get('/configuracion/tipo-documento', [TipoDocumentoController::class, 'index'])->name('configuracion.tipo-documento');
    Route::post('/tipo-documentos', [TipoDocumentoController::class, 'store'])->name('tipo-documentos.store');
    Route::put('/tipo-documentos/{id}', [TipoDocumentoController::class, 'update'])->name('tipo-documentos.update');
    Route::delete('/tipo-documentos/{id}', [TipoDocumentoController::class, 'destroy'])->name('tipo-documentos.destroy');
        
    // Usuarios
    Route::get('/configuracion/usuarios', [UserController::class, 'index'])->name('configuracion.usuarios');
    Route::post('/usuarios', [UserController::class, 'store'])->name('usuarios.store');
    Route::put('/usuarios/{id}', [UserController::class, 'update'])->name('usuarios.update');
    Route::delete('/usuarios/{id}', [UserController::class, 'destroy'])->name('usuarios.destroy');
    Route::post('/usuarios/{id}/toggle-active', [UserController::class, 'toggleActive'])->name('usuarios.toggle-active');

    // ============ RUTAS DE CLIENTES ============
    Route::get('/configuracion/clientes', [ClienteController::class, 'index'])->name('configuracion.clientes');
    Route::post('/clientes', [ClienteController::class, 'store'])->name('clientes.store');
    Route::put('/clientes/{id}', [ClienteController::class, 'update'])->name('clientes.update');
    Route::delete('/clientes/{id}', [ClienteController::class, 'destroy'])->name('clientes.destroy');
    Route::post('/clientes/{id}/toggle-active', [ClienteController::class, 'toggleActive'])->name('clientes.toggle-active');
  // Rutas de Vehículos
    Route::get('/vehiculos/vehiculo', [VehiculoController::class, 'index'])->name('vehiculos.vehiculo');
    Route::post('/vehiculos', [VehiculoController::class, 'store'])->name('vehiculos.store');
    Route::put('/vehiculos/{id}', [VehiculoController::class, 'update'])->name('vehiculos.update');
    Route::delete('/vehiculos/{id}', [VehiculoController::class, 'destroy'])->name('vehiculos.destroy');
    Route::post('/vehiculos/{id}/toggle-active', [VehiculoController::class, 'toggleActive'])->name('vehiculos.toggle-active');
    // ============ RUTAS DE AUDITORÍA ============
    Route::get('/auditoria', [AuditLogController::class, 'index'])->name('auditoria.index');

    // ============ RUTAS DE PERFIL ============
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';