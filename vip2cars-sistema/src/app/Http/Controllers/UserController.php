<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\Rol;
use App\Models\Genero;
use App\Models\TipoDocumento;
use Inertia\Inertia;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use App\Traits\Auditable;
use Illuminate\Support\Facades\Auth;

class UserController extends Controller
{
    use Auditable;

    public function index(Request $request)
    {
        // Consulta base con relaciones
        $query = User::with(['rol', 'genero', 'tipoDocumento']);
        
        // Aplicar filtro de búsqueda si existe
        if ($request->filled('search')) {
            $searchTerm = $request->search;
            $query->where(function($q) use ($searchTerm) {
                $q->where('name', 'like', "%{$searchTerm}%")
                  ->orWhere('email', 'like', "%{$searchTerm}%")
                  ->orWhere('numero_documento', 'like', "%{$searchTerm}%")
                  ->orWhereHas('rol', function($subq) use ($searchTerm) {
                      $subq->where('nombre', 'like', "%{$searchTerm}%");
                  });
            });
        }
        
        // Aplicar filtro por rol
        if ($request->filled('rol_id')) {
            $query->where('rol_id', $request->rol_id);
        }
        
        // Aplicar filtro por género
        if ($request->filled('genero_id')) {
            $query->where('genero_id', $request->genero_id);
        }
        
        // Aplicar filtro por tipo de documento
        if ($request->filled('tipo_documento_id')) {
            $query->where('tipo_documento_id', $request->tipo_documento_id);
        }
        
        // Aplicar filtro por estado
        if ($request->filled('estado')) {
            $query->where('activo', $request->estado === 'activo');
        }
        
        // Ordenar y paginar (5 registros por página)
        $users = $query->orderBy('id', 'desc')->paginate(5);
        
        // Mantener los filtros en la paginación
        if ($request->hasAny(['search', 'rol_id', 'genero_id', 'tipo_documento_id', 'estado'])) {
            $users->appends($request->only(['search', 'rol_id', 'genero_id', 'tipo_documento_id', 'estado']));
        }
        
        // Obtener datos para los selects
        $roles = Rol::orderBy('nombre')->get();
        $generos = Genero::orderBy('nombre')->get();
        $tipoDocumentos = TipoDocumento::orderBy('nombre')->get();

        return Inertia::render('Usuarios/index', [
            'users' => $users,
            'roles' => $roles,
            'generos' => $generos,
            'tipoDocumentos' => $tipoDocumentos,
            'filters' => $request->only(['search', 'rol_id', 'genero_id', 'tipo_documento_id', 'estado'])
        ]);
    }


    public function store(Request $request)
    {
        $request->validate([
            'rol_id' => 'required|exists:roles,id',
            'genero_id' => 'nullable|exists:generos,id',
            'tipo_documento_id' => 'required|exists:tipo_documentos,id',
            'numero_documento' => 'required|string|max:20|unique:users,numero_documento',
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users,email',
            'password' => 'required|string|min:8',
            'activo' => 'boolean'
        ]);

        $user = User::create([
            'rol_id' => $request->rol_id,
            'genero_id' => $request->genero_id,
            'tipo_documento_id' => $request->tipo_documento_id,
            'numero_documento' => $request->numero_documento,
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'activo' => $request->activo ?? true
        ]);

        $this->logCreate('Usuario', $user);

        return redirect()->back()->with('success', 'Usuario creado correctamente');
    }

    public function update(Request $request, $id)
    {
        $user = User::findOrFail($id);
        
        $request->validate([
            'rol_id' => 'required|exists:roles,id',
            'genero_id' => 'nullable|exists:generos,id',
            'tipo_documento_id' => 'required|exists:tipo_documentos,id',
            'numero_documento' => 'required|string|max:20|unique:users,numero_documento,' . $id,
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users,email,' . $id,
            'password' => 'nullable|string|min:8',
            'activo' => 'boolean'
        ]);

        // Guardar datos antiguos
        $oldData = [
            'rol_id' => $user->rol_id,
            'genero_id' => $user->genero_id,
            'tipo_documento_id' => $user->tipo_documento_id,
            'numero_documento' => $user->numero_documento,
            'name' => $user->name,
            'email' => $user->email,
            'activo' => $user->activo
        ];
        
        // Preparar datos para actualizar
        $userData = [
            'rol_id' => $request->rol_id,
            'genero_id' => $request->genero_id,
            'tipo_documento_id' => $request->tipo_documento_id,
            'numero_documento' => $request->numero_documento,
            'name' => $request->name,
            'email' => $request->email,
            'activo' => $request->activo
        ];

        if ($request->filled('password')) {
            $userData['password'] = Hash::make($request->password);
        }

        $user->update($userData);

        // Registrar cambios para auditoría
        $changes = [];
        
        // Verificar cada campo individualmente
        if ($oldData['name'] != $user->name) {
            $changes['name'] = ['old' => $oldData['name'], 'new' => $user->name];
        }
        
        if ($oldData['email'] != $user->email) {
            $changes['email'] = ['old' => $oldData['email'], 'new' => $user->email];
        }
        
        if ($oldData['numero_documento'] != $user->numero_documento) {
            $changes['numero_documento'] = ['old' => $oldData['numero_documento'], 'new' => $user->numero_documento];
        }
        
        if ($oldData['activo'] != $user->activo) {
            $changes['activo'] = [
                'old' => $oldData['activo'] ? 'Activo' : 'Inactivo',
                'new' => $user->activo ? 'Activo' : 'Inactivo'
            ];
        }
        
        if ($oldData['rol_id'] != $user->rol_id) {
            $oldRol = Rol::find($oldData['rol_id']);
            $newRol = Rol::find($user->rol_id);
            $changes['rol'] = [
                'old' => $oldRol ? $oldRol->nombre : 'Desconocido',
                'new' => $newRol ? $newRol->nombre : 'Desconocido'
            ];
        }
        
        if ($oldData['genero_id'] != $user->genero_id) {
            $oldGenero = $oldData['genero_id'] ? Genero::find($oldData['genero_id']) : null;
            $newGenero = $user->genero_id ? Genero::find($user->genero_id) : null;
            $changes['genero'] = [
                'old' => $oldGenero ? $oldGenero->nombre : 'No especificado',
                'new' => $newGenero ? $newGenero->nombre : 'No especificado'
            ];
        }
        
        if ($oldData['tipo_documento_id'] != $user->tipo_documento_id) {
            $oldTipo = TipoDocumento::find($oldData['tipo_documento_id']);
            $newTipo = TipoDocumento::find($user->tipo_documento_id);
            $changes['tipo_documento'] = [
                'old' => $oldTipo ? $oldTipo->nombre : 'Desconocido',
                'new' => $newTipo ? $newTipo->nombre : 'Desconocido'
            ];
        }

        if (!empty($changes)) {
            $this->logUpdate('Usuario', $user, $changes);
        }

        return redirect()->back()->with('success', 'Usuario actualizado correctamente');
    }

 public function destroy($id)
{
    /** @var User $user */
    $user = User::findOrFail($id);

    // Usando Auth facade para evitar error
    /** @var User|null $authUser */
    $authUser = Auth::user();

    // Evitar eliminarse a sí mismo
    if ($authUser && $authUser->id == $id) {
        return redirect()->back()->with('error', 'No puedes eliminarte a ti mismo');
    }

    $userData = $user->toArray();
    $user->delete();

    $this->logDelete('Usuario', (object)$userData);

    return redirect()->back()->with('success', 'Usuario eliminado correctamente');
}

public function toggleActive($id)
{
    /** @var User $user */
    $user = User::findOrFail($id);

    /** @var User|null $authUser */
    $authUser = Auth::user();

    // Evitar cambiar estado a sí mismo
    if ($authUser && $authUser->id == $id) {
        return redirect()->back()->with('error', 'No puedes cambiar tu propio estado');
    }

    $oldStatus = $user->activo;
    $user->activo = !$user->activo;
    $user->save();

    $changes = [
        'activo' => [
            'old' => $oldStatus ? 'Activo' : 'Inactivo',
            'new' => $user->activo ? 'Activo' : 'Inactivo'
        ]
    ];

    $this->logUpdate('Usuario', $user, $changes);

    $message = $user->activo ? 'Usuario activado correctamente' : 'Usuario desactivado correctamente';
    
    return redirect()->back()->with('success', $message);
}
}