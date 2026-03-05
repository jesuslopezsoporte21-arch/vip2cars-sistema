<?php
// app/Http/Controllers/DashboardController.php

namespace App\Http\Controllers;

use App\Models\Cliente;
use App\Models\Vehiculo;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;

class DashboardController extends Controller
{
    public function index()
    {
        // Estadísticas generales
        $totalClientes = Cliente::where('activo', true)->count();
        $totalVehiculos = Vehiculo::where('activo', true)->count();
        
        // Calcular satisfacción (ejemplo basado en clientes activos y vehículos)
        $satisfaccion = $this->calcularSatisfaccion();
        
        // Últimos clientes registrados
        $ultimosClientes = Cliente::with('tipoDocumento', 'genero')
            ->where('activo', true)
            ->latest()
            ->take(5)
            ->get()
            ->map(function($cliente) {
                return [
                    'id' => $cliente->id,
                    'nombre_completo' => $cliente->nombres . ' ' . $cliente->apellidos,
                    'numero_documento' => $cliente->numero_documento,
                    'correo' => $cliente->correo,
                    'telefono' => $cliente->telefono,
                    'fecha_registro' => $cliente->created_at->format('d/m/Y'),
                ];
            });
        
        // Últimos vehículos registrados
        $ultimosVehiculos = Vehiculo::with(['cliente', 'modelo.marca'])
            ->where('activo', true)
            ->latest()
            ->take(5)
            ->get()
            ->map(function($vehiculo) {
                return [
                    'id' => $vehiculo->id,
                    'placa' => $vehiculo->placa,
                    'marca' => $vehiculo->modelo->marca->nombre ?? 'N/A',
                    'modelo' => $vehiculo->modelo->nombre ?? 'N/A',
                    'cliente' => $vehiculo->cliente ? 
                        $vehiculo->cliente->nombres . ' ' . $vehiculo->cliente->apellidos : 
                        'Sin cliente',
                    'anio' => $vehiculo->anio_fabricacion,
                ];
            });
        
        // Estadísticas por tipo de vehículo
        $vehiculosPorCombustible = Vehiculo::where('activo', true)
            ->select('tipo_combustible', DB::raw('count(*) as total'))
            ->groupBy('tipo_combustible')
            ->get();
            
        $vehiculosPorTransmision = Vehiculo::where('activo', true)
            ->select('transmision', DB::raw('count(*) as total'))
            ->groupBy('transmision')
            ->get();
        
        return Inertia::render('Dashboard', [
            'estadisticas' => [
                'totalClientes' => $totalClientes,
                'totalVehiculos' => $totalVehiculos,
                'satisfaccion' => $satisfaccion,
                'clientesNuevosMes' => $this->clientesNuevosMes(),
                'vehiculosNuevosMes' => $this->vehiculosNuevosMes(),
            ],
            'ultimosClientes' => $ultimosClientes,
            'ultimosVehiculos' => $ultimosVehiculos,
            'estadisticasVehiculos' => [
                'porCombustible' => $vehiculosPorCombustible,
                'porTransmision' => $vehiculosPorTransmision,
            ],
        ]);
    }
    
    private function calcularSatisfaccion()
    {
        // Aquí puedes implementar tu lógica real de satisfacción
        // Por ahora, calcularemos basado en la proporción de clientes con vehículos
        $totalClientes = Cliente::where('activo', true)->count();
        $clientesConVehiculos = Vehiculo::where('activo', true)
            ->distinct('cliente_id')
            ->count('cliente_id');
        
        if ($totalClientes > 0) {
            $porcentaje = round(($clientesConVehiculos / $totalClientes) * 100);
            return min($porcentaje, 99); // Máximo 99% para dejar margen
        }
        
        return 95; // Valor por defecto
    }
    
    private function clientesNuevosMes()
    {
        return Cliente::whereMonth('created_at', now()->month)
            ->whereYear('created_at', now()->year)
            ->count();
    }
    
    private function vehiculosNuevosMes()
    {
        return Vehiculo::whereMonth('created_at', now()->month)
            ->whereYear('created_at', now()->year)
            ->count();
    }
}