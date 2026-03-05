// resources/js/Pages/Vehiculos/Vehiculo.tsx

import { router } from '@inertiajs/react';
import { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

interface Cliente {
    id: number;
    nombre_completo: string;
}

interface Marca {
    id: number;
    nombre: string;
}

interface Modelo {
    id: number;
    nombre: string;
    marca_id: number;
    marca?: {
        nombre: string;
    };
}

interface Vehiculo {
    id: number;
    placa: string;
    anio_fabricacion: number;
    color: string;
    vin: string | null;
    motor: string | null;
    kilometraje: number | null;
    tipo_combustible: string | null;
    transmision: string | null;
    activo: boolean;
    created_at: string | null;
    cliente?: {
        id: number;
        nombres: string;
        apellidos: string;
    };
    modelo?: {
        id: number;
        nombre: string;
        marca?: {
            nombre: string;
        };
    };
    cliente_id?: number;
    modelo_id?: number;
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
    vehiculos: PaginatedData<Vehiculo>;
    clientes: Cliente[];
    marcas: Marca[];
    modelos: Modelo[];
    filters?: {
        search?: string;
        marca_id?: string;
        modelo_id?: string;
        tipo_combustible?: string;
        transmision?: string;
        estado?: string;
    };
    flash?: {
        success?: string;
        error?: string;
    };
}

// Colores predefinidos para la paleta
const coloresPredefinidos = [
    { nombre: 'Blanco', codigo: '#FFFFFF' },
    { nombre: 'Negro', codigo: '#000000' },
    { nombre: 'Plata', codigo: '#C0C0C0' },
    { nombre: 'Gris', codigo: '#808080' },
    { nombre: 'Rojo', codigo: '#FF0000' },
    { nombre: 'Azul', codigo: '#0000FF' },
    { nombre: 'Verde', codigo: '#00FF00' },
    { nombre: 'Amarillo', codigo: '#FFFF00' },
    { nombre: 'Naranja', codigo: '#FFA500' },
    { nombre: 'Marrón', codigo: '#8B4513' },
    { nombre: 'Beige', codigo: '#F5F5DC' },
    { nombre: 'Dorado', codigo: '#FFD700' },
    { nombre: 'Plateado', codigo: '#C0C0C0' },
    { nombre: 'Burdeos', codigo: '#800020' },
    { nombre: 'Celeste', codigo: '#87CEEB' },
    { nombre: 'Verde Oscuro', codigo: '#006400' },
    { nombre: 'Gris Oscuro', codigo: '#A9A9A9' },
    { nombre: 'Gris Claro', codigo: '#D3D3D3' },
    { nombre: 'Azul Marino', codigo: '#000080' },
    { nombre: 'Vino Tinto', codigo: '#722F37' }
];

// Opciones para combustible
const tiposCombustible = [
    'Gasolina',
    'Diesel',
    'GLP',
    'Eléctrico',
    'Híbrido'
];

// Opciones para transmisión
const tiposTransmision = [
    'Manual',
    'Automática'
];

export default function Vehiculos({ vehiculos, clientes = [], marcas = [], modelos = [], filters = {}, flash }: Props) {
    const [showModal, setShowModal] = useState(false);
    const [editingVehiculo, setEditingVehiculo] = useState<Vehiculo | null>(null);
    const [showFilters, setShowFilters] = useState(false);
    const [modelosFiltrados, setModelosFiltrados] = useState<Modelo[]>(modelos);
    const [formData, setFormData] = useState({
        cliente_id: '',
        modelo_id: '',
        placa: '',
        anio_fabricacion: new Date().getFullYear().toString(),
        color: '',
        vin: '',
        motor: '',
        kilometraje: '',
        tipo_combustible: '',
        transmision: '',
        activo: true
    });

    const [filtersState, setFiltersState] = useState({
        search: filters.search || '',
        marca_id: filters.marca_id || '',
        modelo_id: filters.modelo_id || '',
        tipo_combustible: filters.tipo_combustible || '',
        transmision: filters.transmision || '',
        estado: filters.estado || ''
    });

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

    // Efecto para filtrar modelos por marca seleccionada
    useEffect(() => {
        if (filtersState.marca_id) {
            const marcaId = parseInt(filtersState.marca_id);
            setModelosFiltrados(modelos.filter(m => m.marca_id === marcaId));
        } else {
            setModelosFiltrados(modelos);
        }
    }, [filtersState.marca_id, modelos]);

    // Efecto para filtrar modelos en el modal de edición
    useEffect(() => {
        if (formData.modelo_id && !editingVehiculo) {
            const modeloSeleccionado = modelos.find(m => m.id.toString() === formData.modelo_id);
            if (modeloSeleccionado) {
                // No cambiamos el filtro de marca, solo mantenemos
            }
        }
    }, [formData.modelo_id, modelos, editingVehiculo]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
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

    const handleColorSelect = (colorNombre: string) => {
        setFormData({
            ...formData,
            color: colorNombre
        });
    };

    const openCreateModal = () => {
        setEditingVehiculo(null);
        setFormData({
            cliente_id: '',
            modelo_id: '',
            placa: '',
            anio_fabricacion: new Date().getFullYear().toString(),
            color: '',
            vin: '',
            motor: '',
            kilometraje: '',
            tipo_combustible: '',
            transmision: '',
            activo: true
        });
        setShowModal(true);
    };

    const openEditModal = (vehiculo: Vehiculo) => {
        setEditingVehiculo(vehiculo);
        setFormData({
            cliente_id: vehiculo.cliente_id?.toString() || vehiculo.cliente?.id?.toString() || '',
            modelo_id: vehiculo.modelo_id?.toString() || vehiculo.modelo?.id?.toString() || '',
            placa: vehiculo.placa,
            anio_fabricacion: vehiculo.anio_fabricacion.toString(),
            color: vehiculo.color || '',
            vin: vehiculo.vin || '',
            motor: vehiculo.motor || '',
            kilometraje: vehiculo.kilometraje?.toString() || '',
            tipo_combustible: vehiculo.tipo_combustible || '',
            transmision: vehiculo.transmision || '',
            activo: Boolean(vehiculo.activo)
        });
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
        setEditingVehiculo(null);
        setFormData({
            cliente_id: '',
            modelo_id: '',
            placa: '',
            anio_fabricacion: new Date().getFullYear().toString(),
            color: '',
            vin: '',
            motor: '',
            kilometraje: '',
            tipo_combustible: '',
            transmision: '',
            activo: true
        });
    };

    const aplicarFiltros = () => {
        router.get('/vehiculos/vehiculo', filtersState, {
            preserveState: true,
            preserveScroll: true
        });
    };

    const limpiarFiltros = () => {
        setFiltersState({
            search: '',
            marca_id: '',
            modelo_id: '',
            tipo_combustible: '',
            transmision: '',
            estado: ''
        });
        router.get('/vehiculos/vehiculo', {}, {
            preserveState: true,
            preserveScroll: true
        });
    };

    const goToPage = (page: number) => {
        router.get('/vehiculos/vehiculo', {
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
        if (!formData.cliente_id) {
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: 'Debes seleccionar un cliente',
                confirmButtonColor: '#e53e3e',
                background: '#1a1a1a',
                color: '#fff'
            });
            return;
        }

        if (!formData.modelo_id) {
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: 'Debes seleccionar un modelo',
                confirmButtonColor: '#e53e3e',
                background: '#1a1a1a',
                color: '#fff'
            });
            return;
        }

        if (!formData.placa.trim()) {
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: 'La placa es requerida',
                confirmButtonColor: '#e53e3e',
                background: '#1a1a1a',
                color: '#fff'
            });
            return;
        }

        if (!formData.anio_fabricacion) {
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: 'El año de fabricación es requerido',
                confirmButtonColor: '#e53e3e',
                background: '#1a1a1a',
                color: '#fff'
            });
            return;
        }

        if (!formData.color) {
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: 'El color es requerido',
                confirmButtonColor: '#e53e3e',
                background: '#1a1a1a',
                color: '#fff'
            });
            return;
        }

        const dataToSend = {
            cliente_id: parseInt(formData.cliente_id),
            modelo_id: parseInt(formData.modelo_id),
            placa: formData.placa.toUpperCase(),
            anio_fabricacion: parseInt(formData.anio_fabricacion),
            color: formData.color,
            vin: formData.vin || null,
            motor: formData.motor || null,
            kilometraje: formData.kilometraje ? parseInt(formData.kilometraje) : null,
            tipo_combustible: formData.tipo_combustible || null,
            transmision: formData.transmision || null,
            activo: formData.activo
        };

        if (editingVehiculo) {
            // Actualizar vehículo existente
            router.put(`/vehiculos/${editingVehiculo.id}`, dataToSend, {
                onSuccess: () => {
                    Swal.fire({
                        icon: 'success',
                        title: '¡Actualizado!',
                        text: 'Vehículo actualizado correctamente',
                        confirmButtonColor: '#e53e3e',
                        timer: 2000,
                        showConfirmButton: false,
                        background: '#1a1a1a',
                        color: '#fff'
                    });
                    closeModal();
                },
                onError: (errors) => {
                    let errorMessage = 'No se pudo actualizar el vehículo';
                    
                    if (errors.placa && errors.placa.includes('already been taken')) {
                        errorMessage = `La placa ${formData.placa} ya está registrada`;
                    } else if (errors.vin && errors.vin.includes('already been taken')) {
                        errorMessage = `El VIN ${formData.vin} ya está registrado`;
                    } else if (errors.placa) {
                        errorMessage = errors.placa;
                    } else if (errors.vin) {
                        errorMessage = errors.vin;
                    } else {
                        errorMessage = Object.values(errors)[0] as string || 'No se pudo actualizar el vehículo';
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
            // Crear nuevo vehículo
            router.post('/vehiculos', dataToSend, {
                onSuccess: () => {
                    Swal.fire({
                        icon: 'success',
                        title: '¡Creado!',
                        text: 'Vehículo creado correctamente',
                        confirmButtonColor: '#e53e3e',
                        timer: 2000,
                        showConfirmButton: false,
                        background: '#1a1a1a',
                        color: '#fff'
                    });
                    closeModal();
                },
                onError: (errors) => {
                    let errorMessage = 'No se pudo crear el vehículo';
                    
                    if (errors.placa && errors.placa.includes('already been taken')) {
                        errorMessage = `La placa ${formData.placa} ya está registrada`;
                    } else if (errors.vin && errors.vin.includes('already been taken')) {
                        errorMessage = `El VIN ${formData.vin} ya está registrado`;
                    } else if (errors.placa) {
                        errorMessage = errors.placa;
                    } else if (errors.vin) {
                        errorMessage = errors.vin;
                    } else {
                        errorMessage = Object.values(errors)[0] as string || 'No se pudo crear el vehículo';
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

    const handleToggleActive = (id: number, placa: string, currentStatus: boolean) => {
        const action = currentStatus ? 'desactivar' : 'activar';
        
        Swal.fire({
            title: `¿${action} vehículo?`,
            html: `¿Estás seguro de ${action} el vehículo <strong>${placa}</strong>?`,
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
                router.post(`/vehiculos/${id}/toggle-active`, {}, {
                    onSuccess: () => {
                        Swal.fire({
                            icon: 'success',
                            title: '¡Actualizado!',
                            text: `Vehículo ${action}do correctamente`,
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

    const handleDelete = (id: number, placa: string) => {
        Swal.fire({
            title: '¿Eliminar vehículo?',
            html: `¿Estás seguro de eliminar el vehículo <strong>${placa}</strong>?`,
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
                router.delete(`/vehiculos/${id}`, {
                    onSuccess: () => {
                        Swal.fire({
                            icon: 'success',
                            title: '¡Eliminado!',
                            text: 'Vehículo eliminado correctamente',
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

    // Obtener nombre del cliente
    const getNombreCliente = (vehiculo: Vehiculo) => {
        if (vehiculo.cliente) {
            return `${vehiculo.cliente.nombres} ${vehiculo.cliente.apellidos}`;
        }
        return 'Cliente no especificado';
    };

    // Obtener nombre de la marca y modelo
    const getMarcaModelo = (vehiculo: Vehiculo) => {
        if (vehiculo.modelo) {
            const marca = vehiculo.modelo.marca?.nombre || '';
            return `${marca} ${vehiculo.modelo.nombre}`;
        }
        return 'Modelo no especificado';
    };

    // Obtener el código de color para mostrar
    const getColorHex = (colorNombre: string) => {
        const color = coloresPredefinidos.find(c => c.nombre === colorNombre);
        return color?.codigo || '#CCCCCC';
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex justify-between items-center">
                    <div>
                        <h2 className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                            Gestión de Vehículos
                        </h2>
                        <p className="text-sm text-gray-500 mt-1">
                            Administra los vehículos del sistema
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
                            <span>Nuevo Vehículo</span>
                        </button>

                        <div className="flex items-center space-x-2 bg-gradient-to-r from-red-50 to-red-100 px-4 py-2 rounded-xl">
                            <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0" />
                            </svg>
                            <span className="text-sm font-medium text-red-700">
                                {vehiculos.total} vehículos
                            </span>
                        </div>
                    </div>
                </div>
            }
        >
            <Head title="Vehículos - VIP2CARS" />

            <div className="py-6">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    
                    {/* Filtros */}
                    {showFilters && (
                        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 animate-fadeIn">
                            <h3 className="text-lg font-semibold text-gray-800 mb-4">Filtros de búsqueda</h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                {/* Búsqueda por texto */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Buscar
                                    </label>
                                    <input
                                        type="text"
                                        value={filtersState.search}
                                        onChange={(e) => setFiltersState({...filtersState, search: e.target.value})}
                                        placeholder="Placa, VIN, color, cliente..."
                                        className="w-full rounded-xl border-gray-300 bg-gray-50 focus:border-red-500 focus:ring-red-500"
                                    />
                                </div>

                                {/* Filtro por Marca */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Marca
                                    </label>
                                    <select
                                        value={filtersState.marca_id}
                                        onChange={(e) => {
                                            setFiltersState({
                                                ...filtersState, 
                                                marca_id: e.target.value,
                                                modelo_id: '' // Resetear modelo al cambiar marca
                                            });
                                        }}
                                        className="w-full rounded-xl border-gray-300 bg-gray-50 focus:border-red-500 focus:ring-red-500"
                                    >
                                        <option value="">Todas las marcas</option>
                                        {marcas.map((marca) => (
                                            <option key={marca.id} value={marca.id}>{marca.nombre}</option>
                                        ))}
                                    </select>
                                </div>

                                {/* Filtro por Modelo */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Modelo
                                    </label>
                                    <select
                                        value={filtersState.modelo_id}
                                        onChange={(e) => setFiltersState({...filtersState, modelo_id: e.target.value})}
                                        className="w-full rounded-xl border-gray-300 bg-gray-50 focus:border-red-500 focus:ring-red-500"
                                    >
                                        <option value="">Todos los modelos</option>
                                        {modelosFiltrados.map((modelo) => (
                                            <option key={modelo.id} value={modelo.id}>{modelo.nombre}</option>
                                        ))}
                                    </select>
                                </div>

                                {/* Filtro por Combustible */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Combustible
                                    </label>
                                    <select
                                        value={filtersState.tipo_combustible}
                                        onChange={(e) => setFiltersState({...filtersState, tipo_combustible: e.target.value})}
                                        className="w-full rounded-xl border-gray-300 bg-gray-50 focus:border-red-500 focus:ring-red-500"
                                    >
                                        <option value="">Todos</option>
                                        {tiposCombustible.map((tipo) => (
                                            <option key={tipo} value={tipo}>{tipo}</option>
                                        ))}
                                    </select>
                                </div>

                                {/* Filtro por Transmisión */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Transmisión
                                    </label>
                                    <select
                                        value={filtersState.transmision}
                                        onChange={(e) => setFiltersState({...filtersState, transmision: e.target.value})}
                                        className="w-full rounded-xl border-gray-300 bg-gray-50 focus:border-red-500 focus:ring-red-500"
                                    >
                                        <option value="">Todos</option>
                                        {tiposTransmision.map((tipo) => (
                                            <option key={tipo} value={tipo}>{tipo}</option>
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

                    {/* Tabla de vehículos */}
                    <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gradient-to-r from-red-50 to-red-100">
                                    <tr>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-red-600 uppercase">ID</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-red-600 uppercase">Vehículo</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-red-600 uppercase">Cliente</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-red-600 uppercase">Placa</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-red-600 uppercase">Color</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-red-600 uppercase">Año</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-red-600 uppercase">Estado</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-red-600 uppercase">Fecha Creación</th>
                                        <th className="px-6 py-4 text-right text-xs font-semibold text-red-600 uppercase">Acciones</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {vehiculos.data && vehiculos.data.length > 0 ? (
                                        vehiculos.data.map((vehiculo) => (
                                            <tr 
                                                key={vehiculo.id} 
                                                className="hover:bg-gradient-to-r hover:from-red-50 hover:to-red-100/50 transition-all duration-300 group"
                                            >
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <span className="text-sm font-medium text-gray-900 bg-gray-100 px-3 py-1 rounded-full">
                                                        #{vehiculo.id}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <div className="flex items-center">
                                                        <div className="flex-shrink-0 h-8 w-8 bg-gradient-to-br from-red-400 to-red-600 rounded-full flex items-center justify-center text-white font-semibold text-sm shadow-md group-hover:scale-110 transition-transform">
                                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0" />
                                                            </svg>
                                                        </div>
                                                        <div className="ml-4">
                                                            <div className="text-sm font-semibold text-gray-900">
                                                                {getMarcaModelo(vehiculo)}
                                                            </div>
                                                            <div className="text-xs text-gray-500">
                                                                VIN: {vehiculo.vin || 'No especificado'}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <div className="text-sm text-gray-900">{getNombreCliente(vehiculo)}</div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <div className="text-sm font-mono font-bold text-gray-900">{vehiculo.placa}</div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <div className="flex items-center space-x-2">
                                                        <div 
                                                            className="w-5 h-5 rounded-full border border-gray-300" 
                                                            style={{ backgroundColor: getColorHex(vehiculo.color) }}
                                                        ></div>
                                                        <span className="text-sm text-gray-900">{vehiculo.color}</span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                                                    {vehiculo.anio_fabricacion}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                                                        vehiculo.activo 
                                                            ? 'bg-green-100 text-green-800' 
                                                            : 'bg-gray-100 text-gray-800'
                                                    }`}>
                                                        {vehiculo.activo ? 'Activo' : 'Inactivo'}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                                                    {formatDate(vehiculo.created_at)}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-right">
                                                    {/* Botón activar/desactivar */}
                                                    <button
                                                        onClick={() => handleToggleActive(vehiculo.id, vehiculo.placa, vehiculo.activo)}
                                                        className={`p-2 rounded-lg transition-all duration-200 mr-2 ${
                                                            vehiculo.activo
                                                                ? 'text-yellow-600 hover:text-yellow-800 bg-yellow-100 hover:bg-yellow-200'
                                                                : 'text-green-600 hover:text-green-800 bg-green-100 hover:bg-green-200'
                                                        }`}
                                                        title={vehiculo.activo ? 'Desactivar' : 'Activar'}
                                                    >
                                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            {vehiculo.activo ? (
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                            ) : (
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                            )}
                                                        </svg>
                                                    </button>

                                                    {/* Botón editar */}
                                                    <button
                                                        onClick={() => openEditModal(vehiculo)}
                                                        className="text-blue-600 hover:text-blue-800 bg-blue-100 hover:bg-blue-200 p-2 rounded-lg transition-all duration-200 mr-2"
                                                        title="Editar"
                                                    >
                                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                                        </svg>
                                                    </button>

                                                    {/* Botón eliminar */}
                                                    <button
                                                        onClick={() => handleDelete(vehiculo.id, vehiculo.placa)}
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
                                            <td colSpan={9} className="px-6 py-12 text-center">
                                                <svg className="w-16 h-16 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0" />
                                                </svg>
                                                <p className="text-gray-500 text-lg">
                                                    No hay vehículos registrados
                                                </p>
                                                <button
                                                    onClick={openCreateModal}
                                                    className="mt-4 text-red-600 hover:text-red-700 font-medium"
                                                >
                                                    + Crear nuevo vehículo
                                                </button>
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {/* Paginación */}
                        {vehiculos.last_page > 1 && (
                            <div className="bg-gradient-to-r from-gray-50 to-gray-100 px-6 py-4">
                                <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                                    <div className="text-sm text-gray-600">
                                        Mostrando {vehiculos.from} - {vehiculos.to} de {vehiculos.total} vehículos
                                    </div>
                                    
                                    <div className="flex items-center space-x-2">
                                        {/* Botón primera página */}
                                        <button
                                            onClick={() => goToPage(1)}
                                            disabled={vehiculos.current_page === 1}
                                            className={`px-3 py-1 rounded-lg transition-all ${
                                                vehiculos.current_page === 1
                                                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                            }`}
                                        >
                                            ⟪
                                        </button>

                                        {/* Botón anterior */}
                                        <button
                                            onClick={() => goToPage(vehiculos.current_page - 1)}
                                            disabled={vehiculos.current_page === 1}
                                            className={`px-3 py-1 rounded-lg transition-all ${
                                                vehiculos.current_page === 1
                                                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                            }`}
                                        >
                                            ⟨
                                        </button>

                                        {/* Números de página */}
                                        {Array.from({ length: Math.min(5, vehiculos.last_page) }, (_, i) => {
                                            let pageNum;
                                            if (vehiculos.last_page <= 5) {
                                                pageNum = i + 1;
                                            } else if (vehiculos.current_page <= 3) {
                                                pageNum = i + 1;
                                            } else if (vehiculos.current_page >= vehiculos.last_page - 2) {
                                                pageNum = vehiculos.last_page - 4 + i;
                                            } else {
                                                pageNum = vehiculos.current_page - 2 + i;
                                            }
                                            
                                            return (
                                                <button
                                                    key={pageNum}
                                                    onClick={() => goToPage(pageNum)}
                                                    className={`px-3 py-1 rounded-lg transition-all ${
                                                        vehiculos.current_page === pageNum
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
                                            onClick={() => goToPage(vehiculos.current_page + 1)}
                                            disabled={vehiculos.current_page === vehiculos.last_page}
                                            className={`px-3 py-1 rounded-lg transition-all ${
                                                vehiculos.current_page === vehiculos.last_page
                                                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                            }`}
                                        >
                                            ⟩
                                        </button>

                                        {/* Botón última página */}
                                        <button
                                            onClick={() => goToPage(vehiculos.last_page)}
                                            disabled={vehiculos.current_page === vehiculos.last_page}
                                            className={`px-3 py-1 rounded-lg transition-all ${
                                                vehiculos.current_page === vehiculos.last_page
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

            {/* Modal para crear/editar vehículo */}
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
                                    {editingVehiculo ? 'Editar Vehículo' : 'Nuevo Vehículo'}
                                </h3>
                            </div>

                            <form onSubmit={handleSubmit}>
                                <div className="bg-white px-6 py-6 max-h-[70vh] overflow-y-auto">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {/* Cliente */}
                                        <div className="md:col-span-2">
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Cliente <span className="text-red-500">*</span>
                                            </label>
                                            <select
                                                name="cliente_id"
                                                value={formData.cliente_id}
                                                onChange={handleInputChange}
                                                className="w-full rounded-xl border-gray-300 bg-gray-50 focus:border-red-500 focus:ring-red-500"
                                            >
                                                <option value="">Seleccionar cliente...</option>
                                                {clientes.map((cliente) => (
                                                    <option key={cliente.id} value={cliente.id}>{cliente.nombre_completo}</option>
                                                ))}
                                            </select>
                                        </div>

                                        {/* Marca (solo para filtrar modelos) */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Marca
                                            </label>
                                            <select
                                                onChange={(e) => {
                                                    const marcaId = e.target.value;
                                                    if (marcaId) {
                                                        setModelosFiltrados(modelos.filter(m => m.marca_id === parseInt(marcaId)));
                                                    } else {
                                                        setModelosFiltrados(modelos);
                                                    }
                                                    setFormData({...formData, modelo_id: ''});
                                                }}
                                                className="w-full rounded-xl border-gray-300 bg-gray-50 focus:border-red-500 focus:ring-red-500"
                                            >
                                                <option value="">Seleccionar marca (opcional)</option>
                                                {marcas.map((marca) => (
                                                    <option key={marca.id} value={marca.id}>{marca.nombre}</option>
                                                ))}
                                            </select>
                                        </div>

                                        {/* Modelo */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Modelo <span className="text-red-500">*</span>
                                            </label>
                                            <select
                                                name="modelo_id"
                                                value={formData.modelo_id}
                                                onChange={handleInputChange}
                                                className="w-full rounded-xl border-gray-300 bg-gray-50 focus:border-red-500 focus:ring-red-500"
                                            >
                                                <option value="">Seleccionar modelo...</option>
                                                {modelosFiltrados.map((modelo) => (
                                                    <option key={modelo.id} value={modelo.id}>
                                                        {modelo.nombre} {modelo.marca ? `(${modelo.marca.nombre})` : ''}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>

                                        {/* Placa */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Placa <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                name="placa"
                                                value={formData.placa}
                                                onChange={handleInputChange}
                                                placeholder="Ej: ABC-123"
                                                className="w-full rounded-xl border-gray-300 bg-gray-50 focus:border-red-500 focus:ring-red-500 uppercase"
                                            />
                                        </div>

                                        {/* Año Fabricación */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Año Fabricación <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                type="number"
                                                name="anio_fabricacion"
                                                value={formData.anio_fabricacion}
                                                onChange={handleInputChange}
                                                min="1900"
                                                max={new Date().getFullYear() + 1}
                                                className="w-full rounded-xl border-gray-300 bg-gray-50 focus:border-red-500 focus:ring-red-500"
                                            />
                                        </div>

                                        {/* Color con paleta */}
                                        <div className="md:col-span-2">
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Color <span className="text-red-500">*</span>
                                            </label>
                                            <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2 mb-2">
                                                {coloresPredefinidos.map((color) => (
                                                    <button
                                                        key={color.nombre}
                                                        type="button"
                                                        onClick={() => handleColorSelect(color.nombre)}
                                                        className={`p-2 rounded-lg border-2 transition-all ${
                                                            formData.color === color.nombre
                                                                ? 'border-red-500 ring-2 ring-red-200'
                                                                : 'border-gray-200 hover:border-red-300'
                                                        }`}
                                                        title={color.nombre}
                                                    >
                                                        <div className="flex flex-col items-center">
                                                            <div 
                                                                className="w-6 h-6 rounded-full mb-1" 
                                                                style={{ backgroundColor: color.codigo, border: color.codigo === '#FFFFFF' ? '1px solid #ccc' : 'none' }}
                                                            ></div>
                                                            <span className="text-xs">{color.nombre}</span>
                                                        </div>
                                                    </button>
                                                ))}
                                            </div>
                                            <input
                                                type="text"
                                                name="color"
                                                value={formData.color}
                                                onChange={handleInputChange}
                                                placeholder="O escribe el color manualmente"
                                                className="w-full rounded-xl border-gray-300 bg-gray-50 focus:border-red-500 focus:ring-red-500"
                                            />
                                        </div>

                                        {/* VIN */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                VIN (Número de chasis)
                                            </label>
                                            <input
                                                type="text"
                                                name="vin"
                                                value={formData.vin}
                                                onChange={handleInputChange}
                                                placeholder="Ej: 1HGCM82633A123456"
                                                maxLength={17}
                                                className="w-full rounded-xl border-gray-300 bg-gray-50 focus:border-red-500 focus:ring-red-500 uppercase"
                                            />
                                        </div>

                                        {/* Motor */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Motor
                                            </label>
                                            <input
                                                type="text"
                                                name="motor"
                                                value={formData.motor}
                                                onChange={handleInputChange}
                                                placeholder="Ej: 2.0 L Turbo"
                                                className="w-full rounded-xl border-gray-300 bg-gray-50 focus:border-red-500 focus:ring-red-500"
                                            />
                                        </div>

                                        {/* Kilometraje */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Kilometraje
                                            </label>
                                            <input
                                                type="number"
                                                name="kilometraje"
                                                value={formData.kilometraje}
                                                onChange={handleInputChange}
                                                placeholder="Ej: 50000"
                                                min="0"
                                                className="w-full rounded-xl border-gray-300 bg-gray-50 focus:border-red-500 focus:ring-red-500"
                                            />
                                        </div>

                                        {/* Tipo de Combustible */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Tipo de Combustible
                                            </label>
                                            <select
                                                name="tipo_combustible"
                                                value={formData.tipo_combustible}
                                                onChange={handleInputChange}
                                                className="w-full rounded-xl border-gray-300 bg-gray-50 focus:border-red-500 focus:ring-red-500"
                                            >
                                                <option value="">Seleccionar...</option>
                                                {tiposCombustible.map((tipo) => (
                                                    <option key={tipo} value={tipo}>{tipo}</option>
                                                ))}
                                            </select>
                                        </div>

                                        {/* Transmisión */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Transmisión
                                            </label>
                                            <select
                                                name="transmision"
                                                value={formData.transmision}
                                                onChange={handleInputChange}
                                                className="w-full rounded-xl border-gray-300 bg-gray-50 focus:border-red-500 focus:ring-red-500"
                                            >
                                                <option value="">Seleccionar...</option>
                                                {tiposTransmision.map((tipo) => (
                                                    <option key={tipo} value={tipo}>{tipo}</option>
                                                ))}
                                            </select>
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
                                                    Vehículo activo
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
                                        className="px-4 py-2 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-lg hover:from-red-700 hover:to-red-800 transition-all font-medium shadow-lg hover:shadow-xl"
                                    >
                                        {editingVehiculo ? 'Actualizar' : 'Guardar'}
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