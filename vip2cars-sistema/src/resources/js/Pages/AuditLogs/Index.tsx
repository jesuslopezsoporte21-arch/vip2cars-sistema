// resources/js/Pages/AuditLogs/Index.tsx

import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router } from '@inertiajs/react';
import { useState } from 'react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable'; // Cambiar la importación
import Swal from 'sweetalert2';

interface AuditLog {
    id: number;
    user: {
        name: string;
    } | null;
    accion: string;
    tabla: string;
    registro_id: number;
    descripcion: string;
    created_at: string;
}

interface Props {
    logs: {
        data: AuditLog[];
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
        from: number;
        to: number;
    };
    filters?: {
        fecha_desde?: string;
        fecha_hasta?: string;
        accion?: string;
        tabla?: string;
    };
}

export default function AuditLogs({ logs, filters = {} }: Props) {
    const [fechaDesde, setFechaDesde] = useState(filters.fecha_desde || '');
    const [fechaHasta, setFechaHasta] = useState(filters.fecha_hasta || '');
    const [accion, setAccion] = useState(filters.accion || '');
    const [tabla, setTabla] = useState(filters.tabla || '');
    const [showFilters, setShowFilters] = useState(false);

    const getActionColor = (accion: string) => {
        switch(accion) {
            case 'CREATE': return 'bg-green-100 text-green-800';
            case 'UPDATE': return 'bg-blue-100 text-blue-800';
            case 'DELETE': return 'bg-red-100 text-red-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    const getActionIcon = (accion: string) => {
        switch(accion) {
            case 'CREATE':
                return (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                );
            case 'UPDATE':
                return (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                );
            case 'DELETE':
                return (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                );
            default:
                return null;
        }
    };

    const aplicarFiltros = () => {
        router.get('/auditoria', {
            fecha_desde: fechaDesde,
            fecha_hasta: fechaHasta,
            accion: accion,
            tabla: tabla
        }, {
            preserveState: true,
            preserveScroll: true
        });
    };

    const limpiarFiltros = () => {
        setFechaDesde('');
        setFechaHasta('');
        setAccion('');
        setTabla('');
        router.get('/auditoria', {}, {
            preserveState: true,
            preserveScroll: true
        });
    };

    const goToPage = (page: number) => {
        router.get('/auditoria', {
            page,
            fecha_desde: fechaDesde,
            fecha_hasta: fechaHasta,
            accion: accion,
            tabla: tabla
        }, {
            preserveState: true,
            preserveScroll: true
        });
    };

    const exportarPDF = () => {
        // Mostrar loading
        Swal.fire({
            title: 'Generando PDF',
            text: 'Por favor espera...',
            allowOutsideClick: false,
            didOpen: () => {
                Swal.showLoading();
            },
            background: '#1a1a1a',
            color: '#fff'
        });

        try {
            const doc = new jsPDF({
                orientation: 'landscape',
                unit: 'mm',
                format: 'a4'
            });

            // Título
            doc.setFontSize(18);
            doc.setTextColor(229, 62, 62);
            doc.text('Reporte de Auditoría - VIP2CARS', 14, 20);
            
            // Subtítulo con fecha
            doc.setFontSize(10);
            doc.setTextColor(100, 100, 100);
            doc.text(`Generado el: ${new Date().toLocaleString('es-ES')}`, 14, 28);

            // Filtros aplicados
            let filtrosTexto = [];
            if (fechaDesde) filtrosTexto.push(`Desde: ${fechaDesde}`);
            if (fechaHasta) filtrosTexto.push(`Hasta: ${fechaHasta}`);
            if (accion) filtrosTexto.push(`Acción: ${accion}`);
            if (tabla) filtrosTexto.push(`Tabla: ${tabla}`);
            
            if (filtrosTexto.length > 0) {
                doc.setFontSize(9);
                doc.setTextColor(80, 80, 80);
                doc.text(`Filtros: ${filtrosTexto.join(' • ')}`, 14, 34);
            }

            // Datos para la tabla
            const tableColumn = [
                'ID',
                'Fecha/Hora',
                'Usuario',
                'Acción',
                'Tabla',
                'ID Registro',
                'Descripción'
            ];

            const tableRows = logs.data.map(log => [
                log.id.toString(),
                new Date(log.created_at).toLocaleString('es-ES', {
                    day: '2-digit',
                    month: '2-digit',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                }),
                log.user?.name || 'Sistema',
                log.accion,
                log.tabla,
                `#${log.registro_id}`,
                log.descripcion
            ]);

            // Generar tabla con autoTable importado correctamente
            autoTable(doc, {
                head: [tableColumn],
                body: tableRows,
                startY: 40,
                theme: 'striped',
                styles: {
                    fontSize: 8,
                    cellPadding: 3
                },
                headStyles: {
                    fillColor: [229, 62, 62],
                    textColor: [255, 255, 255],
                    fontSize: 9,
                    fontStyle: 'bold'
                },
                alternateRowStyles: {
                    fillColor: [245, 245, 245]
                },
                columnStyles: {
                    0: { cellWidth: 15 },
                    1: { cellWidth: 35 },
                    2: { cellWidth: 30 },
                    3: { cellWidth: 20 },
                    4: { cellWidth: 25 },
                    5: { cellWidth: 20 },
                    6: { cellWidth: 'auto' }
                }
            });

            // Pie de página
            const pageCount = (doc as any).internal.getNumberOfPages();
            for (let i = 1; i <= pageCount; i++) {
                doc.setPage(i);
                doc.setFontSize(8);
                doc.setTextColor(150, 150, 150);
                doc.text(
                    `Página ${i} de ${pageCount} - Total de registros: ${logs.total}`,
                    doc.internal.pageSize.width / 2,
                    doc.internal.pageSize.height - 10,
                    { align: 'center' }
                );
            }

            // Guardar PDF
            doc.save(`auditoria_${new Date().toISOString().split('T')[0]}.pdf`);

            Swal.close();
            Swal.fire({
                icon: 'success',
                title: 'PDF generado',
                text: 'El reporte se ha descargado correctamente',
                timer: 2000,
                showConfirmButton: false,
                background: '#1a1a1a',
                color: '#fff'
            });
        } catch (error) {
            console.error('Error al generar PDF:', error);
            Swal.close();
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: 'No se pudo generar el PDF',
                confirmButtonColor: '#e53e3e',
                background: '#1a1a1a',
                color: '#fff'
            });
        }
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex justify-between items-center">
                    <div>
                        <h2 className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                            Registro de Auditoría
                        </h2>
                        <p className="text-sm text-gray-500 mt-1">
                            Historial de acciones en el sistema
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
                            onClick={exportarPDF}
                            className="flex items-center space-x-2 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white px-4 py-2 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                            <span>Exportar PDF</span>
                        </button>

                        <div className="flex items-center space-x-2 bg-gradient-to-r from-gray-50 to-gray-100 px-4 py-2 rounded-xl">
                            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                            </svg>
                            <span className="text-sm font-medium text-gray-700">
                                {logs.total} registros
                            </span>
                        </div>
                    </div>
                </div>
            }
        >
            <Head title="Auditoría - VIP2CARS" />

            <div className="py-6">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    
                    {/* Filtros */}
                    {showFilters && (
                        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 animate-fadeIn">
                            <h3 className="text-lg font-semibold text-gray-800 mb-4">Filtros de búsqueda</h3>
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                {/* Fecha desde */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Fecha desde
                                    </label>
                                    <input
                                        type="date"
                                        value={fechaDesde}
                                        onChange={(e) => setFechaDesde(e.target.value)}
                                        className="w-full rounded-xl border-gray-300 bg-gray-50 focus:border-red-500 focus:ring-red-500"
                                    />
                                </div>

                                {/* Fecha hasta */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Fecha hasta
                                    </label>
                                    <input
                                        type="date"
                                        value={fechaHasta}
                                        onChange={(e) => setFechaHasta(e.target.value)}
                                        className="w-full rounded-xl border-gray-300 bg-gray-50 focus:border-red-500 focus:ring-red-500"
                                    />
                                </div>

                                {/* Acción */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Acción
                                    </label>
                                    <select
                                        value={accion}
                                        onChange={(e) => setAccion(e.target.value)}
                                        className="w-full rounded-xl border-gray-300 bg-gray-50 focus:border-red-500 focus:ring-red-500"
                                    >
                                        <option value="">Todas</option>
                                        <option value="CREATE">CREATE</option>
                                        <option value="UPDATE">UPDATE</option>
                                        <option value="DELETE">DELETE</option>
                                    </select>
                                </div>

                                {/* Tabla */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Tabla
                                    </label>
                                    <select
                                        value={tabla}
                                        onChange={(e) => setTabla(e.target.value)}
                                        className="w-full rounded-xl border-gray-300 bg-gray-50 focus:border-red-500 focus:ring-red-500"
                                    >
                                        <option value="">Todas</option>
                                        <option value="Rol">Roles</option>
                                        <option value="Genero">Géneros</option>
                                        <option value="TipoDocumento">Tipos Documento</option>
                                        <option value="Marca">Marcas</option>
                                        <option value="Modelo">Modelos</option>
                                        <option value="Usuario">Usuarios</option>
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

                    {/* Tabla */}
                    <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
                                    <tr>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">
                                            Fecha/Hora
                                        </th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">
                                            Usuario
                                        </th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">
                                            Acción
                                        </th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">
                                            Tabla
                                        </th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">
                                            ID Registro
                                        </th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">
                                            Descripción
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {logs.data.map((log) => (
                                        <tr key={log.id} className="hover:bg-gray-50 transition-colors">
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                                                {new Date(log.created_at).toLocaleString('es-ES', {
                                                    day: '2-digit',
                                                    month: '2-digit',
                                                    year: 'numeric',
                                                    hour: '2-digit',
                                                    minute: '2-digit',
                                                    second: '2-digit'
                                                })}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="flex items-center">
                                                    <div className="flex-shrink-0 h-8 w-8 bg-gradient-to-br from-gray-400 to-gray-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                                                        {log.user?.name?.charAt(0) || 'S'}
                                                    </div>
                                                    <div className="ml-3">
                                                        <div className="text-sm font-medium text-gray-900">
                                                            {log.user?.name || 'Sistema'}
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className={`px-2 py-1 inline-flex items-center space-x-1 text-xs leading-5 font-semibold rounded-full ${getActionColor(log.accion)}`}>
                                                    {getActionIcon(log.accion)}
                                                    <span>{log.accion}</span>
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                                                {log.tabla}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                                                #{log.registro_id}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-600 max-w-md">
                                                {log.descripcion}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Paginación */}
                        {logs.last_page > 1 && (
                            <div className="bg-gradient-to-r from-gray-50 to-gray-100 px-6 py-4">
                                <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                                    <div className="text-sm text-gray-600">
                                        Mostrando {logs.from} - {logs.to} de {logs.total} registros
                                    </div>
                                    
                                    <div className="flex items-center space-x-2">
                                        {/* Botón primera página */}
                                        <button
                                            onClick={() => goToPage(1)}
                                            disabled={logs.current_page === 1}
                                            className={`px-3 py-1 rounded-lg transition-all ${
                                                logs.current_page === 1
                                                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                            }`}
                                        >
                                            ⟪
                                        </button>

                                        {/* Botón anterior */}
                                        <button
                                            onClick={() => goToPage(logs.current_page - 1)}
                                            disabled={logs.current_page === 1}
                                            className={`px-3 py-1 rounded-lg transition-all ${
                                                logs.current_page === 1
                                                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                            }`}
                                        >
                                            ⟨
                                        </button>

                                        {/* Números de página */}
                                        {Array.from({ length: Math.min(5, logs.last_page) }, (_, i) => {
                                            let pageNum;
                                            if (logs.last_page <= 5) {
                                                pageNum = i + 1;
                                            } else if (logs.current_page <= 3) {
                                                pageNum = i + 1;
                                            } else if (logs.current_page >= logs.last_page - 2) {
                                                pageNum = logs.last_page - 4 + i;
                                            } else {
                                                pageNum = logs.current_page - 2 + i;
                                            }
                                            
                                            return (
                                                <button
                                                    key={pageNum}
                                                    onClick={() => goToPage(pageNum)}
                                                    className={`px-3 py-1 rounded-lg transition-all ${
                                                        logs.current_page === pageNum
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
                                            onClick={() => goToPage(logs.current_page + 1)}
                                            disabled={logs.current_page === logs.last_page}
                                            className={`px-3 py-1 rounded-lg transition-all ${
                                                logs.current_page === logs.last_page
                                                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                            }`}
                                        >
                                            ⟩
                                        </button>

                                        {/* Botón última página */}
                                        <button
                                            onClick={() => goToPage(logs.last_page)}
                                            disabled={logs.current_page === logs.last_page}
                                            className={`px-3 py-1 rounded-lg transition-all ${
                                                logs.current_page === logs.last_page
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
        </AuthenticatedLayout>
    );
}