<?php

namespace App\Http\Controllers;

use App\Models\TipoDocumento;
use Inertia\Inertia;
use Illuminate\Http\Request;
use App\Traits\Auditable;

class TipoDocumentoController extends Controller
{
    use Auditable;

    public function index()
    {
        $tipoDocumentos = TipoDocumento::orderBy('id', 'desc')->get();
        
        return Inertia::render('TipoDocumentos/index', [
            'tipoDocumentos' => $tipoDocumentos
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'nombre' => 'required|string|max:255|unique:tipo_documentos,nombre',
            'longitud' => 'nullable|integer|min:1|max:20'
        ]);

        $tipoDocumento = TipoDocumento::create([
            'nombre' => $request->nombre,
            'longitud' => $request->longitud
        ]);

        $this->logCreate('TipoDocumento', $tipoDocumento);

        return redirect()->back()->with('success', 'Tipo de documento creado correctamente');
    }

    public function update(Request $request, $id)
    {
        $tipoDocumento = TipoDocumento::findOrFail($id);
        
        $request->validate([
            'nombre' => 'required|string|max:255|unique:tipo_documentos,nombre,' . $id,
            'longitud' => 'nullable|integer|min:1|max:20'
        ]);

        $oldData = $tipoDocumento->toArray();
        $tipoDocumento->update([
            'nombre' => $request->nombre,
            'longitud' => $request->longitud
        ]);

        $changes = [];
        if ($oldData['nombre'] != $request->nombre) {
            $changes['nombre'] = ['old' => $oldData['nombre'], 'new' => $request->nombre];
        }
        if ($oldData['longitud'] != $request->longitud) {
            $changes['longitud'] = ['old' => $oldData['longitud'], 'new' => $request->longitud];
        }

        $this->logUpdate('TipoDocumento', $tipoDocumento, $changes);

        return redirect()->back()->with('success', 'Tipo de documento actualizado correctamente');
    }

    public function destroy($id)
    {
        $tipoDocumento = TipoDocumento::findOrFail($id);
        
        if ($tipoDocumento->clientes()->count() > 0 || $tipoDocumento->users()->count() > 0) {
            return redirect()->back()->with('error', 'No se puede eliminar porque tiene registros asociados');
        }
        
        $tipoDocumentoData = $tipoDocumento->toArray();
        $tipoDocumento->delete();

        $this->logDelete('TipoDocumento', (object)$tipoDocumentoData);

        return redirect()->back()->with('success', 'Tipo de documento eliminado correctamente');
    }
}