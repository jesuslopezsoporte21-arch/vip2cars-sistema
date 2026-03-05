<?php

namespace App\Http\Controllers;

use App\Models\Marca;
use Inertia\Inertia;
use Illuminate\Http\Request;
use App\Traits\Auditable;

class MarcaController extends Controller
{
    use Auditable;

    public function index()
    {
        $marcas = Marca::withCount('modelos')->orderBy('id', 'desc')->get();
        
        return Inertia::render('Marcas/index', [
            'marcas' => $marcas
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'nombre' => 'required|string|max:255|unique:marcas,nombre'
        ]);

        $marca = Marca::create([
            'nombre' => $request->nombre
        ]);

        $this->logCreate('Marca', $marca);

        return redirect()->back()->with('success', 'Marca creada correctamente');
    }

    public function update(Request $request, $id)
    {
        $marca = Marca::findOrFail($id);
        
        $request->validate([
            'nombre' => 'required|string|max:255|unique:marcas,nombre,' . $id
        ]);

        $oldData = $marca->toArray();
        $marca->update([
            'nombre' => $request->nombre
        ]);

        $changes = [
            'nombre' => [
                'old' => $oldData['nombre'],
                'new' => $request->nombre
            ]
        ];
        $this->logUpdate('Marca', $marca, $changes);

        return redirect()->back()->with('success', 'Marca actualizada correctamente');
    }

    public function destroy($id)
    {
        $marca = Marca::findOrFail($id);
        
        if ($marca->modelos()->count() > 0) {
            return redirect()->back()->with('error', 'No se puede eliminar la marca porque tiene modelos asociados');
        }
        
        $marcaData = $marca->toArray();
        $marca->delete();

        $this->logDelete('Marca', (object)$marcaData);

        return redirect()->back()->with('success', 'Marca eliminada correctamente');
    }
}