<?php

namespace App\Http\Controllers;

use App\Models\Modelo;
use App\Models\Marca;
use Inertia\Inertia;
use Illuminate\Http\Request;
use App\Traits\Auditable;

class ModeloController extends Controller
{
    use Auditable;

    public function index()
    {
        $modelos = Modelo::with('marca')
            ->withCount('vehiculos')
            ->orderBy('id', 'desc')
            ->get();
        
        $marcas = Marca::orderBy('nombre')->get();

        return Inertia::render('Modelos/index', [
            'modelos' => $modelos,
            'marcas' => $marcas
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'marca_id' => 'required|exists:marcas,id',
            'nombre' => 'required|string|max:255|unique:modelos,nombre,NULL,id,marca_id,' . $request->marca_id
        ]);

        $modelo = Modelo::create([
            'marca_id' => $request->marca_id,
            'nombre' => $request->nombre
        ]);

        $this->logCreate('Modelo', $modelo);

        return redirect()->back()->with('success', 'Modelo creado correctamente');
    }

    public function update(Request $request, $id)
    {
        $modelo = Modelo::findOrFail($id);
        
        $request->validate([
            'marca_id' => 'required|exists:marcas,id',
            'nombre' => 'required|string|max:255|unique:modelos,nombre,' . $id . ',id,marca_id,' . $request->marca_id
        ]);

        $oldData = $modelo->toArray();
        $modelo->update([
            'marca_id' => $request->marca_id,
            'nombre' => $request->nombre
        ]);

        $changes = [];
        if ($oldData['nombre'] != $request->nombre) {
            $changes['nombre'] = ['old' => $oldData['nombre'], 'new' => $request->nombre];
        }
        if ($oldData['marca_id'] != $request->marca_id) {
            $marcaOld = Marca::find($oldData['marca_id']);
            $marcaNew = Marca::find($request->marca_id);
            $changes['marca'] = [
                'old' => $marcaOld?->nombre ?? 'Desconocida',
                'new' => $marcaNew?->nombre ?? 'Desconocida'
            ];
        }

        $this->logUpdate('Modelo', $modelo, $changes);

        return redirect()->back()->with('success', 'Modelo actualizado correctamente');
    }

    public function destroy($id)
    {
        $modelo = Modelo::findOrFail($id);
        
        if ($modelo->vehiculos()->count() > 0) {
            return redirect()->back()->with('error', 'No se puede eliminar el modelo porque tiene vehículos asociados');
        }
        
        $modeloData = $modelo->toArray();
        $modelo->delete();

        $this->logDelete('Modelo', (object)$modeloData);

        return redirect()->back()->with('success', 'Modelo eliminado correctamente');
    }
}