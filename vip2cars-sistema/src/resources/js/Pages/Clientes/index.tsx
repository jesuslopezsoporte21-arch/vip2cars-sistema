// resources/js/Pages/Configuracion/Clientes.tsx

import { router } from '@inertiajs/react';
import { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

interface Genero {
    id: number;
    nombre: string;
}

interface TipoDocumento {
    id: number;
    nombre: string;
    longitud: number | null;
}

interface Cliente {
    id: number;
    nombres: string;
    apellidos: string;
    correo: string | null;
    numero_documento: string;
    telefono: string | null;
    telefono_secundario: string | null;
    direccion: string | null;
    departamento: string | null;
    provincia: string | null;
    distrito: string | null;
    fecha_nacimiento: string | null;
    activo: boolean;
    created_at: string | null;
    genero?: {
        id: number;
        nombre: string;
    } | null;
    tipo_documento?: {
        id: number;
        nombre: string;
    };
    genero_id?: number;
    tipo_documento_id?: number;
}

interface PaginatedData<T> {
    data: T[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    from: number;
    to: number;
}

interface Props {
    clientes: PaginatedData<Cliente>;
    generos: Genero[];
    tipoDocumentos: TipoDocumento[];
    filters?: {
        search?: string;
        genero_id?: string;
        tipo_documento_id?: string;
        estado?: string;
    };
    flash?: {
        success?: string;
        error?: string;
    };
}

export default function Clientes({ clientes, generos = [], tipoDocumentos = [], filters = {}, flash }: Props) {
    const [searchTerm, setSearchTerm] = useState(filters.search || '');
    const [showModal, setShowModal] = useState(false);
    const [editingCliente, setEditingCliente] = useState<Cliente | null>(null);
    const [documentoError, setDocumentoError] = useState('');
    const [showFilters, setShowFilters] = useState(false);
    const [formData, setFormData] = useState({
        genero_id: '',
        tipo_documento_id: '',
        numero_documento: '',
        nombres: '',
        apellidos: '',
        correo: '',
        telefono: '',
        telefono_secundario: '',
        direccion: '',
        departamento: '',
        provincia: '',
        distrito: '',
        fecha_nacimiento: '',
        activo: true
    });

    const [filtersState, setFiltersState] = useState({
        search: filters.search || '',
        genero_id: filters.genero_id || '',
        tipo_documento_id: filters.tipo_documento_id || '',
        estado: filters.estado || ''
    });

    // Obtener la longitud del documento seleccionado
    const selectedTipoDocumento = tipoDocumentos.find(td => td.id.toString() === formData.tipo_documento_id);
    const longitudRequerida = selectedTipoDocumento?.longitud;

    // Validar longitud del documento
    useEffect(() => {
        if (longitudRequerida && formData.numero_documento) {
            // Validar que solo sean números
            const soloNumeros = /^\d+$/.test(formData.numero_documento);
            if (!soloNumeros) {
                setDocumentoError('Solo se permiten números');
            } else if (formData.numero_documento.length !== longitudRequerida) {
                setDocumentoError(`Debe tener exactamente ${longitudRequerida} dígitos`);
            } else {
                setDocumentoError('');
            }
        } else if (!longitudRequerida && formData.numero_documento) {
            // Si no hay longitud definida, solo validar que sean números
            const soloNumeros = /^\d+$/.test(formData.numero_documento);
            setDocumentoError(soloNumeros ? '' : 'Solo se permiten números');
        } else {
            setDocumentoError('');
        }
    }, [formData.numero_documento, formData.tipo_documento_id, longitudRequerida]);

    // Efecto para mostrar mensajes flash
    useEffect(() => {
        if (flash?.success) {
            Swal.fire({
                icon: 'success',
                title: '¡Éxito!',
                text: flash.success,
                confirmButtonColor: '#e53e3e',
                timer: 3000,
                background: '#1a1a1a',
                color: '#fff'
            });
        }
        if (flash?.error) {
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: flash.error,
                confirmButtonColor: '#e53e3e',
                background: '#1a1a1a',
                color: '#fff'
            });
        }
    }, [flash]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target;
        
        if (type === 'checkbox') {
            const checkbox = e.target as HTMLInputElement;
            setFormData({
                ...formData,
                [name]: checkbox.checked
            });
        } else {
            setFormData({
                ...formData,
                [name]: value
            });
        }
    };

    const openCreateModal = () => {
        setEditingCliente(null);
        setFormData({
            genero_id: '',
            tipo_documento_id: '',
            numero_documento: '',
            nombres: '',
            apellidos: '',
            correo: '',
            telefono: '',
            telefono_secundario: '',
            direccion: '',
            departamento: '',
            provincia: '',
            distrito: '',
            fecha_nacimiento: '',
            activo: true
        });
        setDocumentoError('');
        setShowModal(true);
    };

    const openEditModal = (cliente: Cliente) => {
        setEditingCliente(cliente);
        setFormData({
            genero_id: cliente.genero_id?.toString() || cliente.genero?.id?.toString() || '',
            tipo_documento_id: cliente.tipo_documento_id?.toString() || cliente.tipo_documento?.id?.toString() || '',
            numero_documento: cliente.numero_documento,
            nombres: cliente.nombres,
            apellidos: cliente.apellidos,
            correo: cliente.correo || '',
            telefono: cliente.telefono || '',
            telefono_secundario: cliente.telefono_secundario || '',
            direccion: cliente.direccion || '',
            departamento: cliente.departamento || '',
            provincia: cliente.provincia || '',
            distrito: cliente.distrito || '',
            fecha_nacimiento: cliente.fecha_nacimiento ? cliente.fecha_nacimiento.split('T')[0] : '',
            activo: Boolean(cliente.activo)
        });
        setDocumentoError('');
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
        setEditingCliente(null);
        setFormData({
            genero_id: '',
            tipo_documento_id: '',
            numero_documento: '',
            nombres: '',
            apellidos: '',
            correo: '',
            telefono: '',
            telefono_secundario: '',
            direccion: '',
            departamento: '',
            provincia: '',
            distrito: '',
            fecha_nacimiento: '',
            activo: true
        });
        setDocumentoError('');
    };

    const aplicarFiltros = () => {
        router.get('/configuracion/clientes', filtersState, {
            preserveState: true,
            preserveScroll: true
        });
    };

    const limpiarFiltros = () => {
        setFiltersState({
            search: '',
            genero_id: '',
            tipo_documento_id: '',
            estado: ''
        });
        router.get('/configuracion/clientes', {}, {
            preserveState: true,
            preserveScroll: true
        });
    };

    const goToPage = (page: number) => {
        router.get('/configuracion/clientes', {
            page,
            ...filtersState
        }, {
            preserveState: true,
            preserveScroll: true
        });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Validaciones básicas
        if (!formData.nombres.trim()) {
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: 'Los nombres son requeridos',
                confirmButtonColor: '#e53e3e',
                background: '#1a1a1a',
                color: '#fff'
            });
            return;
        }

        if (!formData.apellidos.trim()) {
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: 'Los apellidos son requeridos',
                confirmButtonColor: '#e53e3e',
                background: '#1a1a1a',
                color: '#fff'
            });
            return;
        }

        if (!formData.tipo_documento_id) {
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: 'Debes seleccionar un tipo de documento',
                confirmButtonColor: '#e53e3e',
                background: '#1a1a1a',
                color: '#fff'
            });
            return;
        }

        if (!formData.numero_documento.trim()) {
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: 'El número de documento es requerido',
                confirmButtonColor: '#e53e3e',
                background: '#1a1a1a',
                color: '#fff'
            });
            return;
        }

        // Validar longitud del documento
        if (documentoError) {
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: documentoError,
                confirmButtonColor: '#e53e3e',
                background: '#1a1a1a',
                color: '#fff'
            });
            return;
        }

        // Validar correo si se proporciona
        if (formData.correo && !/^\S+@\S+\.\S+$/.test(formData.correo)) {
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: 'El correo electrónico no es válido',
                confirmButtonColor: '#e53e3e',
                background: '#1a1a1a',
                color: '#fff'
            });
            return;
        }

        const dataToSend = {
            genero_id: formData.genero_id ? parseInt(formData.genero_id) : null,
            tipo_documento_id: parseInt(formData.tipo_documento_id),
            numero_documento: formData.numero_documento,
            nombres: formData.nombres,
            apellidos: formData.apellidos,
            correo: formData.correo || null,
            telefono: formData.telefono || null,
            telefono_secundario: formData.telefono_secundario || null,
            direccion: formData.direccion || null,
            departamento: formData.departamento || null,
            provincia: formData.provincia || null,
            distrito: formData.distrito || null,
            fecha_nacimiento: formData.fecha_nacimiento || null,
            activo: formData.activo
        };

        if (editingCliente) {
            // Actualizar cliente existente
            router.put(`/clientes/${editingCliente.id}`, dataToSend, {
                onSuccess: () => {
                    Swal.fire({
                        icon: 'success',
                        title: '¡Actualizado!',
                        text: 'Cliente actualizado correctamente',
                        confirmButtonColor: '#e53e3e',
                        timer: 2000,
                        showConfirmButton: false,
                        background: '#1a1a1a',
                        color: '#fff'
                    });
                    closeModal();
                },
                onError: (errors) => {
                    // Traducir errores de validación al español
                    let errorMessage = 'No se pudo actualizar el cliente';
                    
                    if (errors.numero_documento && errors.numero_documento.includes('already been taken')) {
                        errorMessage = `El número de documento ${formData.numero_documento} ya está registrado`;
                    } else if (errors.correo && errors.correo.includes('already been taken')) {
                        errorMessage = `El correo ${formData.correo} ya está registrado`;
                    } else if (errors.numero_documento) {
                        errorMessage = errors.numero_documento;
                    } else if (errors.correo) {
                        errorMessage = errors.correo;
                    } else {
                        errorMessage = Object.values(errors)[0] as string || 'No se pudo actualizar el cliente';
                    }
                    
                    Swal.fire({
                        icon: 'error',
                        title: 'Error',
                        text: errorMessage,
                        confirmButtonColor: '#e53e3e',
                        background: '#1a1a1a',
                        color: '#fff'
                    });
                }
            });
        } else {
            // Crear nuevo cliente
            router.post('/clientes', dataToSend, {
                onSuccess: () => {
                    Swal.fire({
                        icon: 'success',
                        title: '¡Creado!',
                        text: 'Cliente creado correctamente',
                        confirmButtonColor: '#e53e3e',
                        timer: 2000,
                        showConfirmButton: false,
                        background: '#1a1a1a',
                        color: '#fff'
                    });
                    closeModal();
                },
                onError: (errors) => {
                    // Traducir errores de validación al español
                    let errorMessage = 'No se pudo crear el cliente';
                    
                    if (errors.numero_documento && errors.numero_documento.includes('already been taken')) {
                        errorMessage = `El número de documento ${formData.numero_documento} ya está registrado`;
                    } else if (errors.correo && errors.correo.includes('already been taken')) {
                        errorMessage = `El correo ${formData.correo} ya está registrado`;
                    } else if (errors.numero_documento) {
                        errorMessage = errors.numero_documento;
                    } else if (errors.correo) {
                        errorMessage = errors.correo;
                    } else {
                        errorMessage = Object.values(errors)[0] as string || 'No se pudo crear el cliente';
                    }
                    
                    Swal.fire({
                        icon: 'error',
                        title: 'Error',
                        text: errorMessage,
                        confirmButtonColor: '#e53e3e',
                        background: '#1a1a1a',
                        color: '#fff'
                    });
                }
            });
        }
    };

    const handleToggleActive = (id: number, nombreCompleto: string, currentStatus: boolean) => {
        const action = currentStatus ? 'desactivar' : 'activar';
        
        Swal.fire({
            title: `¿${action} cliente?`,
            html: `¿Estás seguro de ${action} el cliente <strong>${nombreCompleto}</strong>?`,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: currentStatus ? '#e53e3e' : '#10b981',
            cancelButtonColor: '#6b7280',
            confirmButtonText: `Sí, ${action}`,
            cancelButtonText: 'Cancelar',
            background: '#1a1a1a',
            color: '#fff'
        }).then((result) => {
            if (result.isConfirmed) {
                router.post(`/clientes/${id}/toggle-active`, {}, {
                    onSuccess: () => {
                        Swal.fire({
                            icon: 'success',
                            title: '¡Actualizado!',
                            text: `Cliente ${action}do correctamente`,
                            confirmButtonColor: '#e53e3e',
                            timer: 2000,
                            showConfirmButton: false,
                            background: '#1a1a1a',
                            color: '#fff'
                        });
                    }
                });
            }
        });
    };

    const handleDelete = (id: number, nombreCompleto: string) => {
        Swal.fire({
            title: '¿Eliminar cliente?',
            html: `¿Estás seguro de eliminar el cliente <strong>${nombreCompleto}</strong>?`,
            text: 'Esta acción no se puede deshacer',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#e53e3e',
            cancelButtonColor: '#6b7280',
            confirmButtonText: 'Sí, eliminar',
            cancelButtonText: 'Cancelar',
            background: '#1a1a1a',
            color: '#fff'
        }).then((result) => {
            if (result.isConfirmed) {
                router.delete(`/clientes/${id}`, {
                    onSuccess: () => {
                        Swal.fire({
                            icon: 'success',
                            title: '¡Eliminado!',
                            text: 'Cliente eliminado correctamente',
                            confirmButtonColor: '#e53e3e',
                            timer: 2000,
                            showConfirmButton: false,
                            background: '#1a1a1a',
                            color: '#fff'
                        });
                    }
                });
            }
        });
    };

    // Función para formatear fecha
    const formatDate = (dateString: string | null) => {
        if (!dateString) return 'Fecha no disponible';
        try {
            return new Date(dateString).toLocaleDateString('es-ES', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
        } catch (error) {
            return 'Fecha inválida';
        }
    };

    // Obtener nombre completo del cliente
    const getNombreCompleto = (cliente: Cliente) => {
        return `${cliente.nombres} ${cliente.apellidos}`;
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex justify-between items-center">
                    <div>
                        <h2 className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                            Gestión de Clientes
                        </h2>
                        <p className="text-sm text-gray-500 mt-1">
                            Administra los clientes del sistema
                        </p>
                    </div>
                    <div className="flex items-center space-x-3">
                        <button
                            onClick={() => setShowFilters(!showFilters)}
                            className="flex items-center space-x-2 bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 text-white px-4 py-2 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                            </svg>
                            <span>{showFilters ? 'Ocultar filtros' : 'Mostrar filtros'}</span>
                        </button>
                        
                        <button
                            onClick={openCreateModal}
                            className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-semibold py-2 px-6 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 flex items-center space-x-2"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                            </svg>
                            <span>Nuevo Cliente</span>
                        </button>

                        <div className="flex items-center space-x-2 bg-gradient-to-r from-red-50 to-red-100 px-4 py-2 rounded-xl">
                            <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                            <span className="text-sm font-medium text-red-700">
                                {clientes.total} clientes
                            </span>
                        </div>
                    </div>
                </div>
            }
        >
            <Head title="Clientes - VIP2CARS" />

            <div className="py-6">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    
                    {/* Filtros */}
                    {showFilters && (
                        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 animate-fadeIn">
                            <h3 className="text-lg font-semibold text-gray-800 mb-4">Filtros de búsqueda</h3>
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                {/* Búsqueda por texto */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Buscar
                                    </label>
                                    <input
                                        type="text"
                                        value={filtersState.search}
                                        onChange={(e) => setFiltersState({...filtersState, search: e.target.value})}
                                        placeholder="Nombres, documento, teléfono..."
                                        className="w-full rounded-xl border-gray-300 bg-gray-50 focus:border-red-500 focus:ring-red-500"
                                    />
                                </div>

                                {/* Filtro por Género */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Género
                                    </label>
                                    <select
                                        value={filtersState.genero_id}
                                        onChange={(e) => setFiltersState({...filtersState, genero_id: e.target.value})}
                                        className="w-full rounded-xl border-gray-300 bg-gray-50 focus:border-red-500 focus:ring-red-500"
                                    >
                                        <option value="">Todos</option>
                                        {generos.map((genero) => (
                                            <option key={genero.id} value={genero.id}>{genero.nombre}</option>
                                        ))}
                                    </select>
                                </div>

                                {/* Filtro por Tipo Documento */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Tipo Documento
                                    </label>
                                    <select
                                        value={filtersState.tipo_documento_id}
                                        onChange={(e) => setFiltersState({...filtersState, tipo_documento_id: e.target.value})}
                                        className="w-full rounded-xl border-gray-300 bg-gray-50 focus:border-red-500 focus:ring-red-500"
                                    >
                                        <option value="">Todos</option>
                                        {tipoDocumentos.map((td) => (
                                            <option key={td.id} value={td.id}>{td.nombre}</option>
                                        ))}
                                    </select>
                                </div>

                                {/* Filtro por Estado */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Estado
                                    </label>
                                    <select
                                        value={filtersState.estado}
                                        onChange={(e) => setFiltersState({...filtersState, estado: e.target.value})}
                                        className="w-full rounded-xl border-gray-300 bg-gray-50 focus:border-red-500 focus:ring-red-500"
                                    >
                                        <option value="">Todos</option>
                                        <option value="activo">Activos</option>
                                        <option value="inactivo">Inactivos</option>
                                    </select>
                                </div>
                            </div>

                            <div className="flex justify-end space-x-3 mt-4">
                                <button
                                    onClick={limpiarFiltros}
                                    className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-medium"
                                >
                                    Limpiar filtros
                                </button>
                                <button
                                    onClick={aplicarFiltros}
                                    className="px-4 py-2 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-lg hover:from-red-700 hover:to-red-800 transition-all font-medium shadow-lg"
                                >
                                    Aplicar filtros
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Tabla de clientes */}
                    <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gradient-to-r from-red-50 to-red-100">
                                    <tr>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-red-600 uppercase">ID</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-red-600 uppercase">Cliente</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-red-600 uppercase">Documento</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-red-600 uppercase">Contacto</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-red-600 uppercase">Ubicación</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-red-600 uppercase">Estado</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-red-600 uppercase">Fecha Creación</th>
                                        <th className="px-6 py-4 text-right text-xs font-semibold text-red-600 uppercase">Acciones</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {clientes.data && clientes.data.length > 0 ? (
                                        clientes.data.map((cliente) => (
                                            <tr 
                                                key={cliente.id} 
                                                className="hover:bg-gradient-to-r hover:from-red-50 hover:to-red-100/50 transition-all duration-300 group"
                                            >
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <span className="text-sm font-medium text-gray-900 bg-gray-100 px-3 py-1 rounded-full">
                                                        #{cliente.id}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <div className="flex items-center">
                                                        <div className="flex-shrink-0 h-8 w-8 bg-gradient-to-br from-red-400 to-red-600 rounded-full flex items-center justify-center text-white font-semibold text-sm shadow-md group-hover:scale-110 transition-transform">
                                                            {cliente.nombres?.charAt(0).toUpperCase()}
                                                        </div>
                                                        <div className="ml-4">
                                                            <div className="text-sm font-semibold text-gray-900">
                                                                {getNombreCompleto(cliente)}
                                                            </div>
                                                            <div className="text-xs text-gray-500">
                                                                {cliente.genero?.nombre || 'Género no especificado'}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <div className="text-sm text-gray-900">{cliente.numero_documento}</div>
                                                    <div className="text-xs text-gray-500">{cliente.tipo_documento?.nombre}</div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <div className="text-sm text-gray-900">{cliente.correo || 'Sin correo'}</div>
                                                    <div className="text-xs text-gray-500">{cliente.telefono || 'Sin teléfono'}</div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <div className="text-sm text-gray-900">{cliente.distrito || 'Sin distrito'}</div>
                                                    <div className="text-xs text-gray-500">{cliente.departamento || 'Sin departamento'}</div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                                                        cliente.activo 
                                                            ? 'bg-green-100 text-green-800' 
                                                            : 'bg-gray-100 text-gray-800'
                                                    }`}>
                                                        {cliente.activo ? 'Activo' : 'Inactivo'}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                                                    {formatDate(cliente.created_at)}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-right">
                                                    {/* Botón activar/desactivar */}
                                                    <button
                                                        onClick={() => handleToggleActive(cliente.id, getNombreCompleto(cliente), cliente.activo)}
                                                        className={`p-2 rounded-lg transition-all duration-200 mr-2 ${
                                                            cliente.activo
                                                                ? 'text-yellow-600 hover:text-yellow-800 bg-yellow-100 hover:bg-yellow-200'
                                                                : 'text-green-600 hover:text-green-800 bg-green-100 hover:bg-green-200'
                                                        }`}
                                                        title={cliente.activo ? 'Desactivar' : 'Activar'}
                                                    >
                                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            {cliente.activo ? (
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                            ) : (
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                            )}
                                                        </svg>
                                                    </button>

                                                    {/* Botón editar */}
                                                    <button
                                                        onClick={() => openEditModal(cliente)}
                                                        className="text-blue-600 hover:text-blue-800 bg-blue-100 hover:bg-blue-200 p-2 rounded-lg transition-all duration-200 mr-2"
                                                        title="Editar"
                                                    >
                                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                                        </svg>
                                                    </button>

                                                    {/* Botón eliminar */}
                                                    <button
                                                        onClick={() => handleDelete(cliente.id, getNombreCompleto(cliente))}
                                                        className="text-red-600 hover:text-red-800 bg-red-100 hover:bg-red-200 p-2 rounded-lg transition-all duration-200"
                                                        title="Eliminar"
                                                    >
                                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                        </svg>
                                                    </button>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan={8} className="px-6 py-12 text-center">
                                                <svg className="w-16 h-16 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                                </svg>
                                                <p className="text-gray-500 text-lg">
                                                    No hay clientes registrados
                                                </p>
                                                <button
                                                    onClick={openCreateModal}
                                                    className="mt-4 text-red-600 hover:text-red-700 font-medium"
                                                >
                                                    + Crear nuevo cliente
                                                </button>
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {/* Paginación */}
                        {clientes.last_page > 1 && (
                            <div className="bg-gradient-to-r from-gray-50 to-gray-100 px-6 py-4">
                                <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                                    <div className="text-sm text-gray-600">
                                        Mostrando {clientes.from} - {clientes.to} de {clientes.total} clientes
                                    </div>
                                    
                                    <div className="flex items-center space-x-2">
                                        {/* Botón primera página */}
                                        <button
                                            onClick={() => goToPage(1)}
                                            disabled={clientes.current_page === 1}
                                            className={`px-3 py-1 rounded-lg transition-all ${
                                                clientes.current_page === 1
                                                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                            }`}
                                        >
                                            ⟪
                                        </button>

                                        {/* Botón anterior */}
                                        <button
                                            onClick={() => goToPage(clientes.current_page - 1)}
                                            disabled={clientes.current_page === 1}
                                            className={`px-3 py-1 rounded-lg transition-all ${
                                                clientes.current_page === 1
                                                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                            }`}
                                        >
                                            ⟨
                                        </button>

                                        {/* Números de página */}
                                        {Array.from({ length: Math.min(5, clientes.last_page) }, (_, i) => {
                                            let pageNum;
                                            if (clientes.last_page <= 5) {
                                                pageNum = i + 1;
                                            } else if (clientes.current_page <= 3) {
                                                pageNum = i + 1;
                                            } else if (clientes.current_page >= clientes.last_page - 2) {
                                                pageNum = clientes.last_page - 4 + i;
                                            } else {
                                                pageNum = clientes.current_page - 2 + i;
                                            }
                                            
                                            return (
                                                <button
                                                    key={pageNum}
                                                    onClick={() => goToPage(pageNum)}
                                                    className={`px-3 py-1 rounded-lg transition-all ${
                                                        clientes.current_page === pageNum
                                                            ? 'bg-red-600 text-white'
                                                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                                    }`}
                                                >
                                                    {pageNum}
                                                </button>
                                            );
                                        })}

                                        {/* Botón siguiente */}
                                        <button
                                            onClick={() => goToPage(clientes.current_page + 1)}
                                            disabled={clientes.current_page === clientes.last_page}
                                            className={`px-3 py-1 rounded-lg transition-all ${
                                                clientes.current_page === clientes.last_page
                                                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                            }`}
                                        >
                                            ⟩
                                        </button>

                                        {/* Botón última página */}
                                        <button
                                            onClick={() => goToPage(clientes.last_page)}
                                            disabled={clientes.current_page === clientes.last_page}
                                            className={`px-3 py-1 rounded-lg transition-all ${
                                                clientes.current_page === clientes.last_page
                                                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                            }`}
                                        >
                                            ⟫
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Modal para crear/editar cliente */}
            {showModal && (
                <div className="fixed inset-0 z-50 overflow-y-auto">
                    <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
                        <div className="fixed inset-0 transition-opacity" aria-hidden="true">
                            <div className="absolute inset-0 bg-gray-900 opacity-75" onClick={closeModal}></div>
                        </div>

                        <span className="hidden sm:inline-block sm:align-middle sm:h-screen">&#8203;</span>

                        <div className="inline-block align-bottom bg-white rounded-2xl text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-3xl sm:w-full">
                            {/* Header */}
                            <div className="bg-gradient-to-r from-red-600 to-red-700 px-6 py-4">
                                <h3 className="text-lg font-semibold text-white">
                                    {editingCliente ? 'Editar Cliente' : 'Nuevo Cliente'}
                                </h3>
                            </div>

                            <form onSubmit={handleSubmit}>
                                <div className="bg-white px-6 py-6 max-h-[70vh] overflow-y-auto">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {/* Género */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Género
                                            </label>
                                            <select
                                                name="genero_id"
                                                value={formData.genero_id}
                                                onChange={handleInputChange}
                                                className="w-full rounded-xl border-gray-300 bg-gray-50 focus:border-red-500 focus:ring-red-500"
                                            >
                                                <option value="">Seleccionar género...</option>
                                                {generos.map((genero) => (
                                                    <option key={genero.id} value={genero.id}>{genero.nombre}</option>
                                                ))}
                                            </select>
                                        </div>

                                        {/* Tipo Documento */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Tipo Documento <span className="text-red-500">*</span>
                                            </label>
                                            <select
                                                name="tipo_documento_id"
                                                value={formData.tipo_documento_id}
                                                onChange={handleInputChange}
                                                className="w-full rounded-xl border-gray-300 bg-gray-50 focus:border-red-500 focus:ring-red-500"
                                            >
                                                <option value="">Seleccionar tipo de documento...</option>
                                                {tipoDocumentos.map((td) => (
                                                    <option key={td.id} value={td.id}>
                                                        {td.nombre} {td.longitud ? `(${td.longitud} dígitos)` : ''}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>

                                        {/* Número Documento */}
                                        <div className="md:col-span-2">
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Número Documento <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                name="numero_documento"
                                                value={formData.numero_documento}
                                                onChange={handleInputChange}
                                                placeholder={longitudRequerida ? `Ej: ${'0'.repeat(longitudRequerida)}` : "Ej: 12345678"}
                                                className={`w-full rounded-xl border-gray-300 bg-gray-50 focus:border-red-500 focus:ring-red-500 ${
                                                    documentoError ? 'border-red-500 bg-red-50' : ''
                                                }`}
                                            />
                                            {documentoError && (
                                                <p className="mt-1 text-xs text-red-600 flex items-center">
                                                    <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                                                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                                                    </svg>
                                                    {documentoError}
                                                </p>
                                            )}
                                        </div>

                                        {/* Nombres */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Nombres <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                name="nombres"
                                                value={formData.nombres}
                                                onChange={handleInputChange}
                                                placeholder="Ej: Juan Carlos"
                                                className="w-full rounded-xl border-gray-300 bg-gray-50 focus:border-red-500 focus:ring-red-500"
                                            />
                                        </div>

                                        {/* Apellidos */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Apellidos <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                name="apellidos"
                                                value={formData.apellidos}
                                                onChange={handleInputChange}
                                                placeholder="Ej: Pérez Gómez"
                                                className="w-full rounded-xl border-gray-300 bg-gray-50 focus:border-red-500 focus:ring-red-500"
                                            />
                                        </div>

                                        {/* Correo */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Correo Electrónico
                                            </label>
                                            <input
                                                type="email"
                                                name="correo"
                                                value={formData.correo}
                                                onChange={handleInputChange}
                                                placeholder="Ej: cliente@email.com"
                                                className="w-full rounded-xl border-gray-300 bg-gray-50 focus:border-red-500 focus:ring-red-500"
                                            />
                                        </div>

                                        {/* Teléfono */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Teléfono
                                            </label>
                                            <input
                                                type="text"
                                                name="telefono"
                                                value={formData.telefono}
                                                onChange={handleInputChange}
                                                placeholder="Ej: 987654321"
                                                className="w-full rounded-xl border-gray-300 bg-gray-50 focus:border-red-500 focus:ring-red-500"
                                            />
                                        </div>

                                        {/* Teléfono Secundario */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Teléfono Secundario
                                            </label>
                                            <input
                                                type="text"
                                                name="telefono_secundario"
                                                value={formData.telefono_secundario}
                                                onChange={handleInputChange}
                                                placeholder="Ej: 912345678"
                                                className="w-full rounded-xl border-gray-300 bg-gray-50 focus:border-red-500 focus:ring-red-500"
                                            />
                                        </div>

                                        {/* Fecha Nacimiento */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Fecha de Nacimiento
                                            </label>
                                            <input
                                                type="date"
                                                name="fecha_nacimiento"
                                                value={formData.fecha_nacimiento}
                                                onChange={handleInputChange}
                                                className="w-full rounded-xl border-gray-300 bg-gray-50 focus:border-red-500 focus:ring-red-500"
                                            />
                                        </div>

                                        {/* Dirección */}
                                        <div className="md:col-span-2">
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Dirección
                                            </label>
                                            <input
                                                type="text"
                                                name="direccion"
                                                value={formData.direccion}
                                                onChange={handleInputChange}
                                                placeholder="Ej: Av. Principal 123"
                                                className="w-full rounded-xl border-gray-300 bg-gray-50 focus:border-red-500 focus:ring-red-500"
                                            />
                                        </div>

                                        {/* Departamento */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Departamento
                                            </label>
                                            <input
                                                type="text"
                                                name="departamento"
                                                value={formData.departamento}
                                                onChange={handleInputChange}
                                                placeholder="Ej: Lima"
                                                className="w-full rounded-xl border-gray-300 bg-gray-50 focus:border-red-500 focus:ring-red-500"
                                            />
                                        </div>

                                        {/* Provincia */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Provincia
                                            </label>
                                            <input
                                                type="text"
                                                name="provincia"
                                                value={formData.provincia}
                                                onChange={handleInputChange}
                                                placeholder="Ej: Lima"
                                                className="w-full rounded-xl border-gray-300 bg-gray-50 focus:border-red-500 focus:ring-red-500"
                                            />
                                        </div>

                                        {/* Distrito */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Distrito
                                            </label>
                                            <input
                                                type="text"
                                                name="distrito"
                                                value={formData.distrito}
                                                onChange={handleInputChange}
                                                placeholder="Ej: Miraflores"
                                                className="w-full rounded-xl border-gray-300 bg-gray-50 focus:border-red-500 focus:ring-red-500"
                                            />
                                        </div>

                                        {/* Estado Activo */}
                                        <div className="col-span-2">
                                            <label className="flex items-center space-x-3">
                                                <input
                                                    type="checkbox"
                                                    name="activo"
                                                    checked={formData.activo}
                                                    onChange={handleInputChange}
                                                    className="rounded border-gray-300 text-red-600 focus:ring-red-500"
                                                />
                                                <span className="text-sm font-medium text-gray-700">
                                                    Cliente activo
                                                </span>
                                            </label>
                                        </div>
                                    </div>
                                </div>

                                {/* Footer del modal */}
                                <div className="bg-gray-50 px-6 py-4 flex justify-end space-x-3">
                                    <button
                                        type="button"
                                        onClick={closeModal}
                                        className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-medium"
                                    >
                                        Cancelar
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={!!documentoError}
                                        className={`px-4 py-2 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-lg hover:from-red-700 hover:to-red-800 transition-all font-medium shadow-lg hover:shadow-xl ${
                                            documentoError ? 'opacity-50 cursor-not-allowed' : ''
                                        }`}
                                    >
                                        {editingCliente ? 'Actualizar' : 'Guardar'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </AuthenticatedLayout>
    );
}