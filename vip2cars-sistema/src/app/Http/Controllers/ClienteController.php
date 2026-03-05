<?php

namespace App\Http\Controllers;

use App\Models\Cliente;
use App\Models\Genero;
use App\Models\TipoDocumento;
use Inertia\Inertia;
use Illuminate\Http\Request;
use App\Traits\Auditable;
use Illuminate\Support\Facades\Auth;

class ClienteController extends Controller
{
    use Auditable;

    public function index(Request $request)
    {
        $query = Cliente::with(['genero', 'tipoDocumento']);

        if ($request->filled('search')) {
            $searchTerm = $request->search;
            $query->where(function($q) use ($searchTerm) {
                $q->where('nombres', 'like', "%{$searchTerm}%")
                  ->orWhere('apellidos', 'like', "%{$searchTerm}%")
                  ->orWhere('correo', 'like', "%{$searchTerm}%")
                  ->orWhere('numero_documento', 'like', "%{$searchTerm}%")
                  ->orWhere('telefono', 'like', "%{$searchTerm}%");
            });
        }

        if ($request->filled('genero_id')) {
            $query->where('genero_id', $request->genero_id);
        }

        if ($request->filled('tipo_documento_id')) {
            $query->where('tipo_documento_id', $request->tipo_documento_id);
        }

        if ($request->filled('estado')) {
            $query->where('activo', $request->estado === 'activo');
        }

        $clientes = $query->orderBy('id', 'desc')->paginate(5);

        if ($request->hasAny(['search', 'genero_id', 'tipo_documento_id', 'estado'])) {
            $clientes->appends($request->only(['search', 'genero_id', 'tipo_documento_id', 'estado']));
        }

        $generos = Genero::orderBy('nombre')->get();
        $tipoDocumentos = TipoDocumento::orderBy('nombre')->get();

        return Inertia::render('Clientes/index', [
            'clientes' => $clientes,
            'generos' => $generos,
            'tipoDocumentos' => $tipoDocumentos,
            'filters' => $request->only(['search', 'genero_id', 'tipo_documento_id', 'estado'])
        ]);
    }

   public function store(Request $request)
{
    $request->validate([
        'genero_id' => 'nullable|exists:generos,id',
        'tipo_documento_id' => 'required|exists:tipo_documentos,id',
        'numero_documento' => 'required|string|max:20|unique:clientes,numero_documento',
        'nombres' => 'required|string|max:255',
        'apellidos' => 'required|string|max:255',
        'correo' => 'nullable|string|email|max:255|unique:clientes,correo',
        'telefono' => 'nullable|string|max:20',
        'telefono_secundario' => 'nullable|string|max:20',
        'direccion' => 'nullable|string|max:255',
        'departamento' => 'nullable|string|max:100',
        'provincia' => 'nullable|string|max:100',
        'distrito' => 'nullable|string|max:100',
        'fecha_nacimiento' => 'nullable|date',
        'activo' => 'boolean'
    ]);

    $cliente = Cliente::create([
        'genero_id' => $request->genero_id,
        'tipo_documento_id' => $request->tipo_documento_id,
        'numero_documento' => $request->numero_documento,
        'nombres' => $request->nombres,
        'apellidos' => $request->apellidos,
        'correo' => $request->correo,
        'telefono' => $request->telefono,
        'telefono_secundario' => $request->telefono_secundario,
        'direccion' => $request->direccion,
        'departamento' => $request->departamento,
        'provincia' => $request->provincia,
        'distrito' => $request->distrito,
        'fecha_nacimiento' => $request->fecha_nacimiento,
        'activo' => $request->activo ?? true
    ]);

    $this->logCreate('Cliente', $cliente);

    return redirect()->back()->with('success', 'Cliente creado correctamente');
}

    public function update(Request $request, $id)
{
    $cliente = Cliente::findOrFail($id);

    $request->validate([
        'genero_id' => 'nullable|exists:generos,id',
        'tipo_documento_id' => 'required|exists:tipo_documentos,id',
        'numero_documento' => 'required|string|max:20|unique:clientes,numero_documento,' . $id,
        'nombres' => 'required|string|max:255',
        'apellidos' => 'required|string|max:255',
        'correo' => 'nullable|string|email|max:255|unique:clientes,correo,' . $id,
        'telefono' => 'nullable|string|max:20',
        'telefono_secundario' => 'nullable|string|max:20',
        'direccion' => 'nullable|string|max:255',
        'departamento' => 'nullable|string|max:100',
        'provincia' => 'nullable|string|max:100',
        'distrito' => 'nullable|string|max:100',
        'fecha_nacimiento' => 'nullable|date',
        'activo' => 'boolean'
    ]);

    $oldData = $cliente->toArray();

    $clienteData = [
        'genero_id' => $request->genero_id,
        'tipo_documento_id' => $request->tipo_documento_id,
        'numero_documento' => $request->numero_documento,
        'nombres' => $request->nombres,
        'apellidos' => $request->apellidos,
        'correo' => $request->correo,
        'telefono' => $request->telefono,
        'telefono_secundario' => $request->telefono_secundario,
        'direccion' => $request->direccion,
        'departamento' => $request->departamento,
        'provincia' => $request->provincia,
        'distrito' => $request->distrito,
        'fecha_nacimiento' => $request->fecha_nacimiento,
        'activo' => $request->activo ?? $cliente->activo
    ];

    $cliente->update($clienteData);

    $this->logUpdate('Cliente', $cliente, $this->diffChanges($oldData, $cliente->toArray()));

    return redirect()->back()->with('success', 'Cliente actualizado correctamente');
}
    public function destroy($id)
    {
        $cliente = Cliente::findOrFail($id);

        $clienteData = $cliente->toArray();
        $cliente->delete();

        $this->logDelete('Cliente', (object)$clienteData);

        return redirect()->back()->with('success', 'Cliente eliminado correctamente');
    }

    public function toggleActive($id)
    {
        $cliente = Cliente::findOrFail($id);

        $oldStatus = $cliente->activo;
        $cliente->activo = !$cliente->activo;
        $cliente->save();

        $this->logUpdate('Cliente', $cliente, [
            'activo' => ['old' => $oldStatus ? 'Activo' : 'Inactivo', 'new' => $cliente->activo ? 'Activo' : 'Inactivo']
        ]);

        $message = $cliente->activo ? 'Cliente activado correctamente' : 'Cliente desactivado correctamente';

        return redirect()->back()->with('success', $message);
    }

    // Función auxiliar para comparar cambios
    private function diffChanges($old, $new)
    {
        $changes = [];
        foreach ($new as $key => $value) {
            if (array_key_exists($key, $old) && $old[$key] != $value) {
                $changes[$key] = ['old' => $old[$key], 'new' => $value];
            }
        }
        return $changes;
    }
}