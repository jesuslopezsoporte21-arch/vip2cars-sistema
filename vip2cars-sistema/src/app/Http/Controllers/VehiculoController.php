<?php
// app/Http/Controllers/VehiculoController.php

namespace App\Http\Controllers;

use App\Models\Vehiculo;
use App\Models\Cliente;
use App\Models\Modelo;
use App\Models\Marca;
use Inertia\Inertia;
use Illuminate\Http\Request;
use App\Traits\Auditable;

class VehiculoController extends Controller
{
    use Auditable;

    public function index(Request $request)
    {
        $query = Vehiculo::with(['cliente', 'modelo.marca']);

        if ($request->filled('search')) {
            $searchTerm = $request->search;
            $query->where(function($q) use ($searchTerm) {
                $q->where('placa', 'like', "%{$searchTerm}%")
                  ->orWhere('vin', 'like', "%{$searchTerm}%")
                  ->orWhere('color', 'like', "%{$searchTerm}%")
                  ->orWhereHas('cliente', function($subq) use ($searchTerm) {
                      $subq->where('nombres', 'like', "%{$searchTerm}%")
                           ->orWhere('apellidos', 'like', "%{$searchTerm}%");
                  })
                  ->orWhereHas('modelo.marca', function($subq) use ($searchTerm) {
                      $subq->where('nombre', 'like', "%{$searchTerm}%");
                  });
            });
        }

        if ($request->filled('marca_id')) {
            $query->whereHas('modelo', function($q) use ($request) {
                $q->where('marca_id', $request->marca_id);
            });
        }

        if ($request->filled('modelo_id')) {
            $query->where('modelo_id', $request->modelo_id);
        }

        if ($request->filled('tipo_combustible')) {
            $query->where('tipo_combustible', $request->tipo_combustible);
        }

        if ($request->filled('transmision')) {
            $query->where('transmision', $request->transmision);
        }

        if ($request->filled('estado')) {
            $query->where('activo', $request->estado === 'activo');
        }

        $vehiculos = $query->orderBy('id', 'desc')->paginate(5);

        if ($request->hasAny(['search', 'marca_id', 'modelo_id', 'tipo_combustible', 'transmision', 'estado'])) {
            $vehiculos->appends($request->only(['search', 'marca_id', 'modelo_id', 'tipo_combustible', 'transmision', 'estado']));
        }

        $clientes = Cliente::where('activo', true)
            ->orderBy('nombres')
            ->get()
            ->map(function($cliente) {
                return [
                    'id' => $cliente->id,
                    'nombre_completo' => $cliente->nombres . ' ' . $cliente->apellidos
                ];
            });

        $marcas = Marca::orderBy('nombre')->get();
        $modelos = Modelo::with('marca')->orderBy('nombre')->get();

        return Inertia::render('Vehiculos/index', [
            'vehiculos' => $vehiculos,
            'clientes' => $clientes,
            'marcas' => $marcas,
            'modelos' => $modelos,
            'filters' => $request->only(['search', 'marca_id', 'modelo_id', 'tipo_combustible', 'transmision', 'estado'])
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'cliente_id' => 'required|exists:clientes,id',
            'modelo_id' => 'required|exists:modelos,id',
            'placa' => 'required|string|max:10|unique:vehiculos,placa',
            'anio_fabricacion' => 'required|integer|min:1900|max:' . (date('Y') + 1),
            'color' => 'required|string|max:50',
            'vin' => 'nullable|string|max:17|unique:vehiculos,vin',
            'motor' => 'nullable|string|max:50',
            'kilometraje' => 'nullable|integer|min:0',
            'tipo_combustible' => 'nullable|string|in:Gasolina,Diesel,GLP,Eléctrico,Híbrido',
            'transmision' => 'nullable|string|in:Manual,Automática',
            'activo' => 'boolean'
        ]);

        $vehiculo = Vehiculo::create([
            'cliente_id' => $request->cliente_id,
            'modelo_id' => $request->modelo_id,
            'placa' => strtoupper($request->placa),
            'anio_fabricacion' => $request->anio_fabricacion,
            'color' => $request->color,
            'vin' => strtoupper($request->vin),
            'motor' => $request->motor,
            'kilometraje' => $request->kilometraje,
            'tipo_combustible' => $request->tipo_combustible,
            'transmision' => $request->transmision,
            'activo' => $request->activo ?? true
        ]);

        $this->logCreate('Vehículo', $vehiculo);

        return redirect()->back()->with('success', 'Vehículo creado correctamente');
    }

    public function update(Request $request, $id)
    {
        $vehiculo = Vehiculo::findOrFail($id);

        $request->validate([
            'cliente_id' => 'required|exists:clientes,id',
            'modelo_id' => 'required|exists:modelos,id',
            'placa' => 'required|string|max:10|unique:vehiculos,placa,' . $id,
            'anio_fabricacion' => 'required|integer|min:1900|max:' . (date('Y') + 1),
            'color' => 'required|string|max:50',
            'vin' => 'nullable|string|max:17|unique:vehiculos,vin,' . $id,
            'motor' => 'nullable|string|max:50',
            'kilometraje' => 'nullable|integer|min:0',
            'tipo_combustible' => 'nullable|string|in:Gasolina,Diesel,GLP,Eléctrico,Híbrido',
            'transmision' => 'nullable|string|in:Manual,Automática',
            'activo' => 'boolean'
        ]);

        $oldData = $vehiculo->toArray();

        $vehiculoData = [
            'cliente_id' => $request->cliente_id,
            'modelo_id' => $request->modelo_id,
            'placa' => strtoupper($request->placa),
            'anio_fabricacion' => $request->anio_fabricacion,
            'color' => $request->color,
            'vin' => strtoupper($request->vin),
            'motor' => $request->motor,
            'kilometraje' => $request->kilometraje,
            'tipo_combustible' => $request->tipo_combustible,
            'transmision' => $request->transmision,
            'activo' => $request->activo ?? $vehiculo->activo
        ];

        $vehiculo->update($vehiculoData);

        $this->logUpdate('Vehículo', $vehiculo, $this->diffChanges($oldData, $vehiculo->toArray()));

        return redirect()->back()->with('success', 'Vehículo actualizado correctamente');
    }

    public function destroy($id)
    {
        $vehiculo = Vehiculo::findOrFail($id);

        $vehiculoData = $vehiculo->toArray();
        $vehiculo->delete();

        $this->logDelete('Vehículo', (object)$vehiculoData);

        return redirect()->back()->with('success', 'Vehículo eliminado correctamente');
    }

    public function toggleActive($id)
    {
        $vehiculo = Vehiculo::findOrFail($id);

        $oldStatus = $vehiculo->activo;
        $vehiculo->activo = !$vehiculo->activo;
        $vehiculo->save();

        $this->logUpdate('Vehículo', $vehiculo, [
            'activo' => ['old' => $oldStatus ? 'Activo' : 'Inactivo', 'new' => $vehiculo->activo ? 'Activo' : 'Inactivo']
        ]);

        $message = $vehiculo->activo ? 'Vehículo activado correctamente' : 'Vehículo desactivado correctamente';

        return redirect()->back()->with('success', $message);
    }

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