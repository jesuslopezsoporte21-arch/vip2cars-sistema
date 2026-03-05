<?php

namespace App\Traits;

use App\Models\AuditLog;
use Illuminate\Support\Facades\Auth;

trait Auditable
{
    /**
     * Registra una acción en el log de auditoría
     */
    protected function logAudit($accion, $tabla, $registroId = null, $descripcion = null)
    {
        AuditLog::create([
            'user_id' => Auth::id(),
            'accion' => $accion,
            'tabla' => $tabla,
            'registro_id' => $registroId,
            'descripcion' => $descripcion
        ]);
    }

    /**
     * Registra creación
     */
    protected function logCreate($modelo, $registro)
    {
        $descripcion = $this->generateDescription('creó', $modelo, $registro);
        $this->logAudit('CREATE', $modelo, $registro->id, $descripcion);
    }

    /**
     * Registra actualización
     */
    protected function logUpdate($modelo, $registro, $changes = [])
    {
        $descripcion = $this->generateDescription('actualizó', $modelo, $registro, $changes);
        $this->logAudit('UPDATE', $modelo, $registro->id, $descripcion);
    }

    /**
     * Registra eliminación
     */
    protected function logDelete($modelo, $registro)
    {
        $descripcion = $this->generateDescription('eliminó', $modelo, $registro);
        $this->logAudit('DELETE', $modelo, $registro->id, $descripcion);
    }

    /**
     * Genera descripción detallada de la acción
     */
    private function generateDescription($accion, $modelo, $registro, $changes = [])
    {
        $userName = Auth::user()?->name ?? 'Sistema';
        $modeloNombre = class_basename($modelo);
        $registroNombre = $registro->nombre ?? $registro->name ?? $registro->id;
        
        $descripcion = "El usuario {$userName} {$accion} el registro #{$registro->id} de {$modeloNombre}";
        
        if ($registroNombre && $registroNombre != $registro->id) {
            $descripcion .= " ({$registroNombre})";
        }

        if (!empty($changes)) {
            $descripcion .= ". Cambios: " . json_encode($changes, JSON_UNESCAPED_UNICODE);
        }

        return $descripcion;
    }
}