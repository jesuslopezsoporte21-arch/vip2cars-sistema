// resources/js/Pages/Auth/Login.tsx

import Checkbox from '@/Components/Checkbox';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Head, Link, useForm } from '@inertiajs/react';
import { FormEventHandler, useState } from 'react';
import Swal from 'sweetalert2';

export default function Login({
    status,
    canResetPassword,
    estadisticasPublicas = {
        totalClientes: 0,
        totalVehiculos: 0,
        satisfaccion: 95
    }
}: {
    status?: string;
    canResetPassword: boolean;
    estadisticasPublicas?: {
        totalClientes: number;
        totalVehiculos: number;
        satisfaccion: number;
    }
}) {
    const [showPassword, setShowPassword] = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        post(route('login'), {
            onSuccess: () => {
                Swal.fire({
                    icon: 'success',
                    title: '¡Bienvenido a VIP2CARS!',
                    text: 'Inicio de sesión exitoso',
                    confirmButtonColor: '#e53e3e',
                    timer: 2000,
                }).then(() => {
                    window.location.href = route('dashboard');
                });
            },
            onError: () => {
                Swal.fire({
                    icon: 'error',
                    title: 'Error de acceso',
                    text: 'Credenciales incorrectas',
                    confirmButtonColor: '#e53e3e',
                });
            },
            onFinish: () => reset('password'),
        });
    };

    return (
        <>
            <Head title="VIP2CARS - Login" />

            <div className="min-h-screen flex relative overflow-hidden bg-gradient-to-br from-gray-900 via-red-900 to-gray-900">
                
                {/* Fondo con patrón */}
                <div className="absolute inset-0 opacity-10">
                    <div 
                        className="absolute inset-0" 
                        style={{
                            backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
                            backgroundSize: '30px 30px'
                        }}
                    />
                </div>

                {/* Lado izquierdo con información de la BD */}
                <div className="hidden lg:flex lg:w-1/2 relative items-center justify-center p-12">
                    <div className="relative z-10 text-white text-center max-w-lg">
                        {/* Logo */}
                        <div className="mb-8 flex justify-center">
                            <div className="w-24 h-24 bg-red-600 rounded-2xl flex items-center justify-center shadow-2xl animate-pulse">
                                <span className="text-5xl font-bold text-white">VIP</span>
                            </div>
                        </div>
                        
                        <h1 className="text-5xl font-bold mb-4 drop-shadow-lg">
                            VIP2CARS
                        </h1>
                        <p className="text-xl text-gray-200 mb-8">
                            Sistema de Gestión Automotriz
                        </p>
                        
                        {/* ESTADÍSTICAS DESDE LA BD */}
                        <div className="grid grid-cols-3 gap-4">
                            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4 border border-white/20">
                                <div className="text-2xl font-bold text-red-400">
                                    {estadisticasPublicas.totalVehiculos}+
                                </div>
                                <div className="text-sm text-gray-300">Vehículos</div>
                            </div>
                            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4 border border-white/20">
                                <div className="text-2xl font-bold text-red-400">
                                    {estadisticasPublicas.totalClientes}+
                                </div>
                                <div className="text-sm text-gray-300">Clientes</div>
                            </div>
                            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4 border border-white/20">
                                <div className="text-2xl font-bold text-red-400">
                                    {estadisticasPublicas.satisfaccion}%
                                </div>
                                <div className="text-sm text-gray-300">Satisfacción</div>
                            </div>
                        </div>

                        {/* Características */}
                        <div className="mt-8 space-y-3">
                            <div className="flex items-center justify-center space-x-2 text-gray-200">
                                <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                                <span>Gestión de inventario</span>
                            </div>
                            <div className="flex items-center justify-center space-x-2 text-gray-200">
                                <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                                <span>Control de clientes</span>
                            </div>
                            <div className="flex items-center justify-center space-x-2 text-gray-200">
                                <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                                <span>Reportes financieros</span>
                            </div>
                        </div>
                    </div>
                    
                    {/* Overlay oscuro para la imagen */}
                    <div 
                        className="absolute inset-0 bg-cover bg-center"
                        style={{ 
                            backgroundImage: "url('/images/empresa.png')",
                            filter: 'brightness(0.3)'
                        }}
                    />
                </div>

                {/* Formulario de login */}
                <div className="w-full lg:w-1/2 flex items-center justify-center p-6 relative z-10">
                    <div className="w-full max-w-md">
                        <div className="bg-white rounded-3xl shadow-2xl p-8">
                            
                            {/* Título del formulario */}
                            <div className="text-center mb-8">
                                <div className="inline-block p-4 bg-red-600 rounded-2xl mb-4 shadow-lg">
                                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                    </svg>
                                </div>
                                <h2 className="text-3xl font-bold text-gray-800">
                                    Bienvenido
                                </h2>
                                <p className="text-gray-500 mt-2">
                                    Ingresa a tu cuenta
                                </p>
                            </div>

                            <form onSubmit={submit} className="space-y-5">

                                {/* Campo Email */}
                                <div>
                                    <InputLabel htmlFor="email" value="Correo electrónico" />
                                    <div className="relative mt-1">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                            </svg>
                                        </div>
                                        <TextInput
                                            id="email"
                                            type="email"
                                            value={data.email}
                                            className="pl-10 block w-full rounded-xl border-gray-300 bg-gray-50 focus:border-red-500 focus:ring-red-500"
                                            placeholder="tucorreo@ejemplo.com"
                                            onChange={(e) => setData('email', e.target.value)}
                                        />
                                    </div>
                                    <InputError message={errors.email} className="mt-1" />
                                </div>

                                {/* Campo Password */}
                                <div>
                                    <InputLabel htmlFor="password" value="Contraseña" />
                                    <div className="relative mt-1">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                            </svg>
                                        </div>
                                        <TextInput
                                            id="password"
                                            type={showPassword ? "text" : "password"}
                                            value={data.password}
                                            className="pl-10 pr-10 block w-full rounded-xl border-gray-300 bg-gray-50 focus:border-red-500 focus:ring-red-500"
                                            placeholder="••••••••"
                                            onChange={(e) => setData('password', e.target.value)}
                                        />
                                        <button
                                            type="button"
                                            className="absolute inset-y-0 right-0 pr-3 flex items-center"
                                            onClick={() => setShowPassword(!showPassword)}
                                        >
                                            {showPassword ? (
                                                <svg className="h-5 w-5 text-gray-400 hover:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                                                </svg>
                                            ) : (
                                                <svg className="h-5 w-5 text-gray-400 hover:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                                </svg>
                                            )}
                                        </button>
                                    </div>
                                    <InputError message={errors.password} className="mt-1" />
                                </div>

                                {/* Recordarme y olvidé contraseña */}
                                <div className="flex items-center justify-between">
                                    <label className="flex items-center cursor-pointer">
                                        <Checkbox
                                            name="remember"
                                            checked={data.remember}
                                            onChange={(e) => setData('remember', e.target.checked)}
                                        />
                                        <span className="ml-2 text-sm text-gray-600">
                                            Recordarme
                                        </span>
                                    </label>

                                    {canResetPassword && (
                                        <Link
                                            href={route('password.request')}
                                            className="text-sm text-red-600 hover:text-red-700 font-medium"
                                        >
                                            ¿Olvidaste tu contraseña?
                                        </Link>
                                    )}
                                </div>

                                {/* Botón de ingreso */}
                                <PrimaryButton 
                                    disabled={processing}
                                    className="w-full justify-center bg-red-600 hover:bg-red-700 focus:bg-red-700 active:bg-red-800"
                                >
                                    {processing ? (
                                        <span className="flex items-center">
                                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                            </svg>
                                            Ingresando...
                                        </span>
                                    ) : (
                                        'Ingresar'
                                    )}
                                </PrimaryButton>

                                {/* Separador */}
                                <div className="relative my-6">
                                    <div className="absolute inset-0 flex items-center">
                                        <div className="w-full border-t border-gray-200"></div>
                                    </div>
                                    <div className="relative flex justify-center text-sm">
                                        <span className="px-4 bg-white text-gray-500">
                                            Sistema exclusivo para empleados
                                        </span>
                                    </div>
                                </div>

                                {/* Footer */}
                                <p className="text-center text-xs text-gray-400">
                                    © 2024 VIP2CARS. Todos los derechos reservados.
                                </p>

                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}