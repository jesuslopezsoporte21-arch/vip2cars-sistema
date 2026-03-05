<?php
namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\Cliente;
use App\Models\Vehiculo;
use Illuminate\Http\Request;
use Inertia\Inertia;

class LoginController extends Controller
{
    public function create()
    {
        // Obtener estadísticas públicas para mostrar en el login
        $totalClientes = Cliente::where('activo', true)->count();
        $totalVehiculos = Vehiculo::where('activo', true)->count();
        
        // Calcular satisfacción
        $satisfaccion = $this->calcularSatisfaccionPublica();
        
        return Inertia::render('Auth/Login', [
            'status' => session('status'),
            'canResetPassword' => true,
            'estadisticasPublicas' => [
                'totalClientes' => $totalClientes,
                'totalVehiculos' => $totalVehiculos,
                'satisfaccion' => $satisfaccion,
            ]
        ]);
    }
    
    private function calcularSatisfaccionPublica()
    {
        $totalClientes = Cliente::where('activo', true)->count();
        $totalVehiculos = Vehiculo::where('activo', true)->count();
        
        if ($totalClientes > 0) {
            // Relación vehículos por cliente como indicador de satisfacción
            $proporcion = ($totalVehiculos / $totalClientes) * 100;
            return min(round($proporcion), 99);
        }
        
        return 95; // Valor por defecto
    }
}