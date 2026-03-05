
import { Link } from '@inertiajs/react';
import { useState, useEffect } from 'react';

interface MenuItem {
    name: string;
    path: string;
    icon: JSX.Element;
    badge?: number;
}

interface MenuGroup {
    name: string;
    icon: JSX.Element;
    items: MenuItem[];
}

interface SidebarProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
    const [openMenus, setOpenMenus] = useState<{[key: string]: boolean}>({
        clientes: false,
        vehiculos: false,
        configuracion: false
    });
    
    const [isMobile, setIsMobile] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [hoveredItem, setHoveredItem] = useState<string | null>(null);

    // Detectar si es móvil
    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 1024);
        };
        
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const toggleMenu = (menu: string) => {
        setOpenMenus({
            ...openMenus,
            [menu]: !openMenus[menu]
        });
    };

    const isActive = (path: string) => {
        return window.location.pathname === path;
    };

    // Función para filtrar menús por búsqueda
    const filterMenus = (items: MenuItem[]) => {
        if (!searchTerm) return items;
        return items.filter(item => 
            item.name.toLowerCase().includes(searchTerm.toLowerCase())
        );
    };

    const menuGroups: MenuGroup[] = [
        {
            name: 'clientes',
            icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
            ),
            items: [
                { 
                    name: 'Registro de Clientes', 
                    path: '/configuracion/clientes', 
                    icon: (
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                        </svg>
                    )
                }
            ]
        },
        {
            name: 'vehiculos',
            icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0" />
                </svg>
            ),
            items: [
                { 
                    name: 'Marcas', 
                    path: '/vehiculos/marca',
                    badge: 8,
                    icon: (
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h10M7 7v10M7 7l10 10" />
                        </svg>
                    )
                },
                { 
                    name: 'Modelos', 
                    path: '/vehiculos/modelo',
                    badge: 24,
                    icon: (
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7h16M4 12h16M4 17h16" />
                        </svg>
                    )
                },
                { 
                    name: 'Vehículos', 
                    path: '/vehiculos/vehiculo',
                    badge: 156,
                    icon: (
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                    )
                }
            ]
        },
        {
            name: 'configuracion',
            icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
            ),
            items: [
                { 
                    name: 'Roles', 
                    path: '/configuracion/roles',
                    icon: (
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                    )
                },
                { 
                    name: 'Tipo Documento', 
                    path: '/configuracion/tipo-documento',
                    icon: (
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                    )
                },
                { 
                    name: 'Género', 
                    path: '/configuracion/genero',
                    icon: (
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                    )
                },
                { 
                    name: 'Usuarios', 
                    path: '/configuracion/usuarios',
                    badge: 5,
                    icon: (
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                    )
                }
            ]
        }
    ];

    return (
        <>
            <aside 
                className={`
                    bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white h-screen fixed left-0 top-0 
                    overflow-y-auto shadow-2xl transition-all duration-500 ease-in-out z-50
                    ${isOpen ? 'translate-x-0 w-80' : '-translate-x-full w-80'}
                    ${isMobile ? 'shadow-xl' : ''}
                `}
                style={{
                    scrollbarWidth: 'thin',
                    scrollbarColor: '#4B5563 #1F2937'
                }}
            >
                {/* Header */}
                <div className="relative p-6 border-b border-gray-700/50">
                    <div className="flex items-center space-x-4">
                        <div className="relative group">
                            <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-700 rounded-xl flex items-center justify-center shadow-lg transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0" />
                                </svg>
                            </div>
                            <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 border-2 border-gray-900 rounded-full animate-pulse"></div>
                        </div>
                        
                        <div className="animate-fadeIn">
                            <h1 className="text-2xl font-bold bg-gradient-to-r from-white via-red-200 to-white bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient">
                                VIP2CARS
                            </h1>
                            <p className="text-xs text-gray-400 flex items-center space-x-1">
                                <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></span>
                                <span>Sistema Automotriz</span>
                            </p>
                        </div>
                    </div>

                    {/* Barra de búsqueda */}
                    <div className="mt-4">
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Buscar menú..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full px-4 py-2 bg-gray-700/50 border border-gray-600 rounded-lg text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500 transition-all"
                            />
                            <svg className="absolute right-3 top-2.5 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                            {searchTerm && (
                                <button
                                    onClick={() => setSearchTerm('')}
                                    className="absolute right-8 top-2.5 text-gray-400 hover:text-white"
                                >
                                    ×
                                </button>
                            )}
                        </div>
                    </div>
                </div>

                {/* Menú Principal */}
                <nav className="p-4 space-y-2">
                    {/* Dashboard */}
                    <Link
                        href="/dashboard"
                        className={`flex items-center space-x-3 p-3 rounded-xl transition-all duration-300 relative group overflow-hidden
                            ${isActive('/dashboard') 
                                ? 'bg-gradient-to-r from-red-600 to-red-700 text-white shadow-lg shadow-red-600/20' 
                                : 'text-gray-300 hover:bg-gray-700/50 hover:text-white'}`}
                        onClick={() => isMobile && onClose()}
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                        
                        <svg className={`w-5 h-5 transition-transform group-hover:scale-110 group-hover:rotate-3`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                        </svg>
                        <span className="font-medium">Dashboard</span>
                    </Link>

                    {/* Menús dinámicos */}
                    {menuGroups.map((group) => {
                        const filteredItems = filterMenus(group.items);
                        if (searchTerm && filteredItems.length === 0) return null;

                        return (
                            <div key={group.name} className="space-y-1">
                                <button
                                    onClick={() => toggleMenu(group.name)}
                                    onMouseEnter={() => setHoveredItem(group.name)}
                                    onMouseLeave={() => setHoveredItem(null)}
                                    className={`w-full flex items-center justify-between p-3 rounded-xl text-gray-300 hover:bg-gray-700/50 hover:text-white transition-all duration-300 relative group overflow-hidden`}
                                >
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                                    
                                    <div className="flex items-center space-x-3">
                                        <span className={`text-gray-400 group-hover:text-white transition-all duration-300 group-hover:scale-110 group-hover:rotate-3`}>
                                            {group.icon}
                                        </span>
                                        <span className="capitalize font-medium">{group.name}</span>
                                    </div>
                                    
                                    <svg className={`w-4 h-4 transition-all duration-300 ${openMenus[group.name] ? 'rotate-180 transform text-red-400' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </button>

                                {/* Submenús */}
                                {openMenus[group.name] && filteredItems.length > 0 && (
                                    <div className="ml-12 mt-2 space-y-1 animate-slideDown">
                                        {filteredItems.map((item, index) => (
                                            <Link
                                                key={item.path}
                                                href={item.path}
                                                onClick={() => isMobile && onClose()}
                                                className={`flex items-center justify-between p-2 rounded-lg text-sm transition-all duration-300 group/item
                                                    ${isActive(item.path) 
                                                        ? 'bg-red-600/20 text-red-400 border-l-2 border-red-500' 
                                                        : 'text-gray-400 hover:text-white hover:bg-gray-700/50 hover:pl-3'}`}
                                                style={{
                                                    animationDelay: `${index * 50}ms`
                                                }}
                                            >
                                                <div className="flex items-center space-x-2">
                                                    <span className={`transition-transform group-hover/item:scale-110 ${isActive(item.path) ? 'text-red-400' : 'text-gray-500 group-hover/item:text-white'}`}>
                                                        {item.icon}
                                                    </span>
                                                    <span>{item.name}</span>
                                                </div>
                                                
                                                <div className="flex items-center space-x-2">
                                                    {item.badge && (
                                                        <span className="px-1.5 py-0.5 bg-red-600/20 text-red-400 text-xs rounded-full border border-red-600/30">
                                                            {item.badge}
                                                        </span>
                                                    )}
                                                    {isActive(item.path) && (
                                                        <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></span>
                                                    )}
                                                </div>
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </div>
                        );
                    })}

                    {/* Auditoría Link */}
                    <Link
                        href="/auditoria"
                        onClick={() => isMobile && onClose()}
                        className={`flex items-center space-x-3 p-3 rounded-xl transition-all duration-300 relative group overflow-hidden
                            ${isActive('/auditoria') 
                                ? 'bg-red-600 text-white shadow-lg shadow-red-600/20' 
                                : 'text-gray-300 hover:bg-gray-700/50 hover:text-white'}`}
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                        
                        <svg className={`w-5 h-5 transition-transform group-hover:scale-110 group-hover:rotate-3`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                        </svg>
                        <span className="font-medium">Auditoría</span>
                    </Link>
                </nav>

                {/* Footer */}
                <div className="absolute bottom-0 w-full p-4 border-t border-gray-700/50 bg-gradient-to-r from-gray-900 to-gray-800">
                    <div className="flex items-center space-x-3">
                        <div className="relative group">
                            <div className="w-8 h-8 bg-gradient-to-br from-red-500 to-red-700 rounded-full flex items-center justify-center shadow-lg transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                                <span className="text-sm font-bold text-white">VIP</span>
                            </div>
                            <div className="absolute -top-1 -right-1 w-2 h-2 bg-green-500 border border-gray-900 rounded-full"></div>
                        </div>
                        <div className="animate-fadeIn flex-1">
                            <p className="text-xs font-semibold text-white flex items-center">
                                VIP2CARS SISTEMA
                                <span className="ml-2 px-1.5 py-0.5 bg-red-600/30 text-red-400 text-[10px] rounded-full">PRO</span>
                            </p>
                            <p className="text-xs text-gray-400 flex items-center space-x-1">
                                <span>v2.0.0</span>
                                <span className="w-1 h-1 bg-gray-600 rounded-full"></span>
                                <span className="text-green-400">● Online</span>
                            </p>
                        </div>
                    </div>
                    <div className="mt-3 h-1 bg-gray-700 rounded-full overflow-hidden">
                        <div className="h-full w-3/4 bg-gradient-to-r from-red-500 to-red-600 rounded-full animate-pulse"></div>
                    </div>
                </div>
            </aside>
        </>
    );
}