<?php

namespace App\Http\Controllers;

use App\Models\Genero;
use Inertia\Inertia;
use Illuminate\Http\Request;
use App\Traits\Auditable;

class GeneroController extends Controller
{
    use Auditable;

    public function index()
    {
        $generos = Genero::orderBy('id', 'desc')->get();
        
        return Inertia::render('Generos/index', [
            'generos' => $generos
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'nombre' => 'required|string|max:255|unique:generos,nombre'
        ]);

        $genero = Genero::create([
            'nombre' => $request->nombre
        ]);

        $this->logCreate('Género', $genero);

        return redirect()->back()->with('success', 'Género creado correctamente');
    }

    public function update(Request $request, $id)
    {
        $genero = Genero::findOrFail($id);
        
        $request->validate([
            'nombre' => 'required|string|max:255|unique:generos,nombre,' . $id
        ]);

        $oldData = $genero->toArray();
        $genero->update([
            'nombre' => $request->nombre
        ]);

        $changes = [
            'nombre' => [
                'old' => $oldData['nombre'],
                'new' => $request->nombre
            ]
        ];
        $this->logUpdate('Género', $genero, $changes);

        return redirect()->back()->with('success', 'Género actualizado correctamente');
    }

    public function destroy($id)
    {
        $genero = Genero::findOrFail($id);
        
        if ($genero->clientes()->count() > 0 || $genero->users()->count() > 0) {
            return redirect()->back()->with('error', 'No se puede eliminar el género porque tiene registros asociados');
        }
        
        $generoData = $genero->toArray();
        $genero->delete();

        $this->logDelete('Género', (object)$generoData);

        return redirect()->back()->with('success', 'Género eliminado correctamente');
    }
}