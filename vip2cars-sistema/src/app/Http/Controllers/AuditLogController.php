<?php

namespace App\Http\Controllers;

use App\Models\AuditLog;
use Inertia\Inertia;
use Illuminate\Http\Request;

class AuditLogController extends Controller
{

public function index(Request $request)
{
    $query = AuditLog::with('user')->orderBy('created_at', 'desc');
    
    // Aplicar filtros
    if ($request->fecha_desde) {
        $query->whereDate('created_at', '>=', $request->fecha_desde);
    }
    if ($request->fecha_hasta) {
        $query->whereDate('created_at', '<=', $request->fecha_hasta);
    }
    if ($request->accion) {
        $query->where('accion', $request->accion);
    }
    if ($request->tabla) {
        $query->where('tabla', $request->tabla);
    }
    
    $logs = $query->paginate(5); // 5 registros por página
    
    return Inertia::render('AuditLogs/Index', [
        'logs' => $logs
    ]);
}
}