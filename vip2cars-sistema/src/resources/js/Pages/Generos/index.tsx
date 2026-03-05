import { router } from '@inertiajs/react';
import { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

interface Genero {
    id: number;
    nombre: string;
    created_at: string | null;
    updated_at: string | null;
    clientes_count?: number;
    users_count?: number;
}

interface Props {
    generos: Genero[];
    flash?: {
        success?: string;
        error?: string;
    };
}

export default function Generos({ generos = [], flash }: Props) {
    const [searchTerm, setSearchTerm] = useState('');
    const [filteredGeneros, setFilteredGeneros] = useState<Genero[]>(generos || []);
    const [showModal, setShowModal] = useState(false);
    const [editingGenero, setEditingGenero] = useState<Genero | null>(null);
    const [formData, setFormData] = useState({
        nombre: ''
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

    // Efecto para filtrar géneros
    useEffect(() => {
        if (generos && generos.length > 0) {
            const filtered = generos.filter(genero =>
                genero.nombre?.toLowerCase().includes(searchTerm.toLowerCase())
            );
            setFilteredGeneros(filtered);
        } else {
            setFilteredGeneros([]);
        }
    }, [searchTerm, generos]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const openCreateModal = () => {
        setEditingGenero(null);
        setFormData({ nombre: '' });
        setShowModal(true);
    };

    const openEditModal = (genero: Genero) => {
        setEditingGenero(genero);
        setFormData({ nombre: genero.nombre });
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
        setEditingGenero(null);
        setFormData({ nombre: '' });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.nombre.trim()) {
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: 'El nombre del género es requerido',
                confirmButtonColor: '#e53e3e',
                background: '#1a1a1a',
                color: '#fff'
            });
            return;
        }

        if (editingGenero) {
            // Actualizar género existente
            router.put(`/generos/${editingGenero.id}`, formData, {
                onSuccess: () => {
                    Swal.fire({
                        icon: 'success',
                        title: '¡Actualizado!',
                        text: 'Género actualizado correctamente',
                        confirmButtonColor: '#e53e3e',
                        timer: 2000,
                        showConfirmButton: false,
                        background: '#1a1a1a',
                        color: '#fff'
                    });
                    closeModal();
                },
                onError: (errors) => {
                    Swal.fire({
                        icon: 'error',
                        title: 'Error',
                        text: errors.nombre || 'No se pudo actualizar el género',
                        confirmButtonColor: '#e53e3e',
                        background: '#1a1a1a',
                        color: '#fff'
                    });
                }
            });
        } else {
            // Crear nuevo género
            router.post('/generos', formData, {
                onSuccess: () => {
                    Swal.fire({
                        icon: 'success',
                        title: '¡Creado!',
                        text: 'Género creado correctamente',
                        confirmButtonColor: '#e53e3e',
                        timer: 2000,
                        showConfirmButton: false,
                        background: '#1a1a1a',
                        color: '#fff'
                    });
                    closeModal();
                },
                onError: (errors) => {
                    Swal.fire({
                        icon: 'error',
                        title: 'Error',
                        text: errors.nombre || 'No se pudo crear el género',
                        confirmButtonColor: '#e53e3e',
                        background: '#1a1a1a',
                        color: '#fff'
                    });
                }
            });
        }
    };

    const handleDelete = (id: number, nombre: string) => {
        Swal.fire({
            title: '¿Eliminar género?',
            html: `¿Estás seguro de eliminar el género <strong>${nombre}</strong>?`,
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
                router.delete(`/generos/${id}`, {
                    onSuccess: () => {
                        Swal.fire({
                            icon: 'success',
                            title: '¡Eliminado!',
                            text: 'Género eliminado correctamente',
                            confirmButtonColor: '#e53e3e',
                            timer: 2000,
                            showConfirmButton: false,
                            background: '#1a1a1a',
                            color: '#fff'
                        });
                    },
                    onError: (errors) => {
                        Swal.fire({
                            icon: 'error',
                            title: 'Error',
                            text: 'No se puede eliminar porque tiene registros asociados',
                            confirmButtonColor: '#e53e3e',
                            background: '#1a1a1a',
                            color: '#fff'
                        });
                    }
                });
            }
        });
    };

    // Función para formatear fecha de manera segura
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

    return (
        <AuthenticatedLayout
            header={
                <div className="flex justify-between items-center">
                    <div>
                        <h2 className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                            Gestión de Géneros
                        </h2>
                        <p className="text-sm text-gray-500 mt-1">
                            Administra los géneros para clientes y usuarios
                        </p>
                    </div>
                    <div className="flex items-center space-x-2 bg-gradient-to-r from-pink-50 to-pink-100 px-4 py-2 rounded-xl">
                        <svg className="w-5 h-5 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                        <span className="text-sm font-medium text-pink-700">
                            {filteredGeneros?.length || 0} géneros
                        </span>
                    </div>
                </div>
            }
        >
            <Head title="Géneros - VIP2CARS" />

            <div className="py-6">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    
                    {/* Barra de herramientas */}
                    <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
                        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                            {/* Buscador */}
                            <div className="relative w-full md:w-96">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                    </svg>
                                </div>
                                <input
                                    type="text"
                                    placeholder="Buscar género..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="pl-10 w-full rounded-xl border-gray-300 bg-gray-50 focus:border-pink-500 focus:ring-pink-500 transition-all"
                                />
                            </div>

                            {/* Botón agregar con fondo rojo */}
                            <button
                                onClick={openCreateModal}
                                className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-semibold py-2 px-6 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 flex items-center space-x-2"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                </svg>
                                <span>Nuevo Género</span>
                            </button>
                        </div>
                    </div>

                    {/* Tabla de géneros */}
                    <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gradient-to-r from-pink-50 to-pink-100">
                                    <tr>
                                        <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-pink-600 uppercase tracking-wider">
                                            ID
                                        </th>
                                        <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-pink-600 uppercase tracking-wider">
                                            Nombre del Género
                                        </th>
                                        <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-pink-600 uppercase tracking-wider">
                                            Fecha Creación
                                        </th>
                                        <th scope="col" className="px-6 py-4 text-right text-xs font-semibold text-pink-600 uppercase tracking-wider">
                                            Acciones
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {filteredGeneros && filteredGeneros.length > 0 ? (
                                        filteredGeneros.map((genero) => (
                                            <tr 
                                                key={genero.id} 
                                                className="hover:bg-gradient-to-r hover:from-pink-50 hover:to-pink-100/50 transition-all duration-300 group"
                                            >
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <span className="text-sm font-medium text-gray-900 bg-gray-100 px-3 py-1 rounded-full">
                                                        #{genero.id}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <div className="flex items-center">
                                                        <div className="flex-shrink-0 h-8 w-8 bg-gradient-to-br from-pink-400 to-pink-600 rounded-full flex items-center justify-center text-white font-semibold text-sm shadow-md group-hover:scale-110 transition-transform">
                                                            {genero.nombre?.charAt(0).toUpperCase() || 'G'}
                                                        </div>
                                                        <div className="ml-4">
                                                            <div className="text-sm font-semibold text-gray-900">
                                                                {genero.nombre}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <span className="text-sm text-gray-600">
                                                        {formatDate(genero.created_at)}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-right">
                                                    {/* Botón editar con fondo azul */}
                                                    <button
                                                        onClick={() => openEditModal(genero)}
                                                        className="text-blue-600 hover:text-blue-800 bg-blue-100 hover:bg-blue-200 p-2 rounded-lg transition-all duration-200 mr-2"
                                                        title="Editar"
                                                    >
                                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                                        </svg>
                                                    </button>
                                                    {/* Botón eliminar con fondo rojo */}
                                                    <button
                                                        onClick={() => handleDelete(genero.id, genero.nombre)}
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
                                            <td colSpan={4} className="px-6 py-12 text-center">
                                                <svg className="w-16 h-16 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                                </svg>
                                                <p className="text-gray-500 text-lg">
                                                    {searchTerm ? 'No se encontraron géneros' : 'No hay géneros registrados'}
                                                </p>
                                                <button
                                                    onClick={openCreateModal}
                                                    className="mt-4 text-red-600 hover:text-red-700 font-medium"
                                                >
                                                    + Crear nuevo género
                                                </button>
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {/* Footer de la tabla */}
                        {generos && generos.length > 0 && (
                            <div className="bg-gradient-to-r from-gray-50 to-gray-100 px-6 py-3">
                                <div className="flex justify-between items-center text-sm text-gray-600">
                                    <span>Mostrando {filteredGeneros?.length || 0} de {generos?.length || 0} géneros</span>
                                    <span className="font-medium">Total: {generos?.length || 0} géneros</span>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Modal para crear/editar género */}
            {showModal && (
                <div className="fixed inset-0 z-50 overflow-y-auto">
                    <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
                        <div className="fixed inset-0 transition-opacity" aria-hidden="true">
                            <div className="absolute inset-0 bg-gray-900 opacity-75" onClick={closeModal}></div>
                        </div>

                        <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

                        <div className="inline-block align-bottom bg-white rounded-2xl text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
                            {/* Header del modal con rojo */}
                            <div className="bg-gradient-to-r from-red-600 to-red-700 px-6 py-4">
                                <h3 className="text-lg font-semibold text-white">
                                    {editingGenero ? 'Editar Género' : 'Nuevo Género'}
                                </h3>
                            </div>

                            <form onSubmit={handleSubmit}>
                                <div className="bg-white px-6 py-6">
                                    <div className="mb-4">
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Nombre del Género
                                        </label>
                                        <input
                                            type="text"
                                            name="nombre"
                                            value={formData.nombre}
                                            onChange={handleInputChange}
                                            placeholder="Ej: Masculino, Femenino, Otro..."
                                            className="w-full rounded-xl border-gray-300 bg-gray-50 focus:border-red-500 focus:ring-red-500 transition-all"
                                            autoFocus
                                        />
                                        <p className="mt-1 text-xs text-gray-500">
                                            El nombre debe ser único en el sistema
                                        </p>
                                    </div>
                                </div>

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
                                        {editingGenero ? 'Actualizar' : 'Guardar'}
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