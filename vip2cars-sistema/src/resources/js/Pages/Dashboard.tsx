// resources/js/Pages/Dashboard.tsx

import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import { Line, Doughnut } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    ArcElement,
    Filler
} from 'chart.js';
import { useEffect, useState } from 'react';

// Registrar componentes de Chart.js
ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    ArcElement,
    Filler
);

interface Props {
    estadisticas?: {
        totalClientes: number;
        totalVehiculos: number;
        satisfaccion: number;
        clientesNuevosMes: number;
        vehiculosNuevosMes: number;
        ventasMes: number;
    };
    ultimosClientes?: Array<{
        id: number;
        nombre_completo: string;
        correo: string;
        telefono: string;
        fecha_registro: string;
    }>;
    ultimosVehiculos?: Array<{
        id: number;
        placa: string;
        marca: string;
        modelo: string;
        cliente: string;
        anio: number;
    }>;
}

export default function Dashboard({ 
    estadisticas = {
        totalClientes: 0,
        totalVehiculos: 0,
        satisfaccion: 95,
        clientesNuevosMes: 0,
        vehiculosNuevosMes: 0,
        ventasMes: 45000
    },
    ultimosClientes = [],
    ultimosVehiculos = []
}: Props) {
    
    // Estado para controlar la carga
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Simular carga de datos
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 500);
        
        return () => clearTimeout(timer);
    }, []);

    // Valores seguros con fallbacks
    const ventasMes = estadisticas?.ventasMes ?? 45000;
    const totalVehiculos = estadisticas?.totalVehiculos ?? 0;
    const totalClientes = estadisticas?.totalClientes ?? 0;
    const satisfaccion = estadisticas?.satisfaccion ?? 95;
    const vehiculosNuevosMes = estadisticas?.vehiculosNuevosMes ?? 0;
    const clientesNuevosMes = estadisticas?.clientesNuevosMes ?? 0;

    // Datos para el gráfico de líneas (ventas)
    const ventasData = {
        labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun'],
        datasets: [
            {
                label: 'Ventas 2024',
                data: [45000, 52000, 48000, 61000, 58000, 63000],
                borderColor: '#e53e3e',
                backgroundColor: 'rgba(229, 62, 62, 0.15)',
                tension: 0.4,
                fill: true,
                pointBackgroundColor: '#e53e3e',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 4,
                pointHoverRadius: 6
            }
        ]
    };

    // Datos para el gráfico de donut (combustible)
    const combustibleData = {
        labels: ['Gasolina', 'Diesel', 'GLP', 'Eléctrico', 'Híbrido'],
        datasets: [
            {
                data: [45, 30, 15, 7, 3],
                backgroundColor: [
                    '#e53e3e',
                    '#48bb78',
                    '#4299e1',
                    '#ed8936',
                    '#9f7aea'
                ],
                borderWidth: 0,
                hoverOffset: 10
            }
        ]
    };

    const opcionesLinea = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false
            },
            tooltip: {
                backgroundColor: '#1a1a1a',
                titleColor: '#fff',
                bodyColor: '#fff',
                borderColor: '#e53e3e',
                borderWidth: 1,
                callbacks: {
                    label: function(context: any) {
                        return 'S/ ' + context.raw.toLocaleString();
                    }
                }
            }
        },
        scales: {
            y: {
                grid: {
                    color: 'rgba(0, 0, 0, 0.05)'
                },
                ticks: {
                    callback: function(value: any) {
                        return 'S/ ' + value.toLocaleString();
                    }
                }
            },
            x: {
                grid: {
                    display: false
                }
            }
        }
    };

    const opcionesDoughnut = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'bottom' as const,
                labels: {
                    boxWidth: 12,
                    padding: 15,
                    font: {
                        size: 12
                    }
                }
            },
            tooltip: {
                backgroundColor: '#1a1a1a',
                titleColor: '#fff',
                bodyColor: '#fff'
            }
        },
        cutout: '65%'
    };

    if (isLoading) {
        return (
            <AuthenticatedLayout header={<h2 className="text-2xl font-bold">Dashboard</h2>}>
                <div className="min-h-screen flex items-center justify-center">
                    <div className="text-center">
                        <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-red-600 border-t-transparent"></div>
                        <p className="mt-4 text-gray-600">Cargando dashboard...</p>
                    </div>
                </div>
            </AuthenticatedLayout>
        );
    }

    return (
        <AuthenticatedLayout
            header={
                <div className="flex justify-between items-center">
                    <div>
                        <h2 className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                            Panel Administrativo
                        </h2>
                        <p className="text-sm text-gray-500 mt-1">
                            Bienvenido de nuevo, aquí está el resumen de tu negocio
                        </p>
                    </div>
                    <div className="flex items-center space-x-2 bg-gradient-to-r from-red-50 to-red-100 px-4 py-2 rounded-xl">
                        <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <span className="text-sm font-medium text-red-700">
                            {new Date().toLocaleDateString('es-ES', { 
                                day: 'numeric',
                                month: 'long',
                                year: 'numeric'
                            })}
                        </span>
                    </div>
                </div>
            }
        >
            <Head title="Dashboard VIP2CARS" />

            <div className="space-y-6">
                {/* Cards de estadísticas con gradientes */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    
                    {/* Ventas del mes */}
                    <div className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-green-600 opacity-0 group-hover:opacity-10 transition-opacity"></div>
                        <div className="p-6">
                            <div className="flex justify-between items-start">
                                <div>
                                    <p className="text-gray-500 text-sm font-medium">Ventas del mes</p>
                                    <p className="text-3xl font-bold mt-2 text-gray-800">
                                        S/ {ventasMes.toLocaleString()}
                                    </p>
                                    <div className="flex items-center mt-2">
                                        <span className="bg-green-100 text-green-600 text-xs font-semibold px-2 py-1 rounded-full flex items-center">
                                            <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                                            </svg>
                                            12%
                                        </span>
                                        <span className="text-xs text-gray-400 ml-2">vs mes anterior</span>
                                    </div>
                                </div>
                                <div className="bg-gradient-to-br from-green-400 to-green-600 p-3 rounded-xl shadow-lg">
                                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Vehículos disponibles */}
                    <div className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-blue-600 opacity-0 group-hover:opacity-10 transition-opacity"></div>
                        <div className="p-6">
                            <div className="flex justify-between items-start">
                                <div>
                                    <p className="text-gray-500 text-sm font-medium">Vehículos disponibles</p>
                                    <p className="text-3xl font-bold mt-2 text-gray-800">{totalVehiculos}</p>
                                    <p className="text-sm text-blue-600 mt-2 font-medium">+{vehiculosNuevosMes} este mes</p>
                                </div>
                                <div className="bg-gradient-to-br from-blue-400 to-blue-600 p-3 rounded-xl shadow-lg">
                                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0" />
                                    </svg>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Clientes registrados */}
                    <div className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-purple-600 opacity-0 group-hover:opacity-10 transition-opacity"></div>
                        <div className="p-6">
                            <div className="flex justify-between items-start">
                                <div>
                                    <p className="text-gray-500 text-sm font-medium">Clientes registrados</p>
                                    <p className="text-3xl font-bold mt-2 text-gray-800">{totalClientes}</p>
                                    <p className="text-sm text-purple-600 mt-2 font-medium">+{clientesNuevosMes} este mes</p>
                                </div>
                                <div className="bg-gradient-to-br from-purple-400 to-purple-600 p-3 rounded-xl shadow-lg">
                                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                                    </svg>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Satisfacción */}
                    <div className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-r from-red-500 to-red-600 opacity-0 group-hover:opacity-10 transition-opacity"></div>
                        <div className="p-6">
                            <div className="flex justify-between items-start">
                                <div>
                                    <p className="text-gray-500 text-sm font-medium">Satisfacción</p>
                                    <p className="text-3xl font-bold mt-2 text-gray-800">{satisfaccion}%</p>
                                    <div className="flex items-center mt-2">
                                        <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                                            <div 
                                                className="h-full bg-gradient-to-r from-red-500 to-red-600 rounded-full"
                                                style={{ width: `${satisfaccion}%` }}
                                            ></div>
                                        </div>
                                        <span className="text-xs text-gray-400 ml-2">Clientes activos</span>
                                    </div>
                                </div>
                                <div className="bg-gradient-to-br from-red-400 to-red-600 p-3 rounded-xl shadow-lg">
                                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                    </svg>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Gráficos */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    
                    {/* Gráfico de ventas */}
                    <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                        <div className="flex justify-between items-center mb-6">
                            <div>
                                <h3 className="text-lg font-semibold text-gray-800">Ventas por mes</h3>
                                <p className="text-sm text-gray-500">Evolución de ventas 2026</p>
                            </div>
                            <div className="flex items-center space-x-2">
                                <span className="w-3 h-3 bg-red-500 rounded-full"></span>
                                <span className="text-xs text-gray-500">Ventas 2026</span>
                            </div>
                        </div>
                        <div className="h-64">
                            <Line data={ventasData} options={opcionesLinea} />
                        </div>
                    </div>

                    {/* Gráfico de combustibles */}
                    <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                        <div className="flex justify-between items-center mb-6">
                            <div>
                                <h3 className="text-lg font-semibold text-gray-800">Vehículos por combustible</h3>
                                <p className="text-sm text-gray-500">Distribución actual</p>
                            </div>
                        </div>
                        <div className="h-64 flex items-center justify-center">
                            <div className="w-64">
                                <Doughnut data={combustibleData} options={opcionesDoughnut} />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Tablas de últimos registros con más estilo */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    
                    {/* Últimos clientes */}
                    <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                        <div className="flex justify-between items-center mb-6">
                            <div>
                                <h3 className="text-lg font-semibold text-gray-800">Últimos clientes</h3>
                                <p className="text-sm text-gray-500">Registros recientes</p>
                            </div>
                            <button className="text-sm text-red-600 hover:text-red-700 font-medium flex items-center">
                                Ver todos
                                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                            </button>
                        </div>
                        <div className="space-y-3">
                            {ultimosClientes && ultimosClientes.length > 0 ? (
                                ultimosClientes.map((cliente) => (
                                    <div key={cliente.id} className="flex items-center justify-between p-3 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl hover:from-purple-50 hover:to-purple-100 transition-all duration-300 group">
                                        <div className="flex items-center space-x-3">
                                            <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold shadow-md group-hover:scale-110 transition-transform">
                                                {cliente.nombre_completo?.charAt(0) || 'C'}
                                            </div>
                                            <div>
                                                <p className="font-semibold text-gray-800">{cliente.nombre_completo}</p>
                                                <p className="text-xs text-gray-500">{cliente.correo} • {cliente.telefono}</p>
                                            </div>
                                        </div>
                                        <span className="text-xs bg-white px-2 py-1 rounded-full text-gray-600 shadow-sm">
                                            {cliente.fecha_registro}
                                        </span>
                                    </div>
                                ))
                            ) : (
                                <div className="text-center py-8">
                                    <svg className="w-16 h-16 mx-auto text-gray-300 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                                    </svg>
                                    <p className="text-gray-400">No hay clientes registrados</p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Últimos vehículos */}
                    <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                        <div className="flex justify-between items-center mb-6">
                            <div>
                                <h3 className="text-lg font-semibold text-gray-800">Últimos vehículos</h3>
                                <p className="text-sm text-gray-500">Ingresos recientes</p>
                            </div>
                            <button className="text-sm text-red-600 hover:text-red-700 font-medium flex items-center">
                                Ver todos
                                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                            </button>
                        </div>
                        <div className="space-y-3">
                            {ultimosVehiculos && ultimosVehiculos.length > 0 ? (
                                ultimosVehiculos.map((vehiculo) => (
                                    <div key={vehiculo.id} className="flex items-center justify-between p-3 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl hover:from-blue-50 hover:to-blue-100 transition-all duration-300 group">
                                        <div className="flex items-center space-x-3">
                                            <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white shadow-md group-hover:scale-110 transition-transform">
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0" />
                                                </svg>
                                            </div>
                                            <div>
                                                <p className="font-semibold text-gray-800">{vehiculo.marca} {vehiculo.modelo}</p>
                                                <p className="text-xs text-gray-500">
                                                    Placa: {vehiculo.placa} • {vehiculo.cliente}
                                                </p>
                                            </div>
                                        </div>
                                        <span className="text-xs bg-white px-2 py-1 rounded-full text-gray-600 shadow-sm">
                                            {vehiculo.anio}
                                        </span>
                                    </div>
                                ))
                            ) : (
                                <div className="text-center py-8">
                                    <svg className="w-16 h-16 mx-auto text-gray-300 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0" />
                                    </svg>
                                    <p className="text-gray-400">No hay vehículos registrados</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}