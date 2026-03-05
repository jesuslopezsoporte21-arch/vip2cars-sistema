<?php

namespace App\Http\Controllers;

use App\Models\Rol;
use Inertia\Inertia;
use Illuminate\Http\Request;
use App\Traits\Auditable;

class RolController extends Controller
{
    use Auditable;

    public function index()
    {
        $roles = Rol::orderBy('id', 'desc')->get();
        
        return Inertia::render('Roles/index', [
            'roles' => $roles
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'nombre' => 'required|string|max:255|unique:roles,nombre'
        ]);

        $rol = Rol::create([
            'nombre' => $request->nombre
        ]);

        // Registrar auditoría
        $this->logCreate('Rol', $rol);

        return redirect()->back()->with('success', 'Rol creado correctamente');
    }

    public function update(Request $request, $id)
    {
        $rol = Rol::findOrFail($id);
        
        $request->validate([
            'nombre' => 'required|string|max:255|unique:roles,nombre,' . $id
        ]);

        $oldData = $rol->toArray();
        $rol->update([
            'nombre' => $request->nombre
        ]);

        // Registrar auditoría con los cambios
        $changes = [
            'nombre' => [
                'old' => $oldData['nombre'],
                'new' => $request->nombre
            ]
        ];
        $this->logUpdate('Rol', $rol, $changes);

        return redirect()->back()->with('success', 'Rol actualizado correctamente');
    }

    public function destroy($id)
    {
        $rol = Rol::findOrFail($id);
        $rolData = $rol->toArray();
        $rol->delete();

        // Registrar auditoría
        $this->logDelete('Rol', (object)$rolData);

        return redirect()->back()->with('success', 'Rol eliminado correctamente');
    }
}