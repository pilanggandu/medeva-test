import { useForm } from 'react-hook-form';
import { Eye, EyeOff } from 'lucide-react';
import { yupResolver } from '@hookform/resolvers/yup';
import { useNavigate } from 'react-router-dom';
import { loginSchema } from '../validations/loginSchema.js';
import { useAuth } from '../hooks/useAuth.js';
import { login } from '../services/auth.api.js';
import { useState } from 'react';

export default function LoginPage() {
    const { login: setAuth } = useAuth();
    const navigate = useNavigate();

    const { register, handleSubmit, formState: { errors, isSubmitting }, setError } = useForm({
        resolver: yupResolver(loginSchema),
    });

    const [showPassword, setShowPassword] = useState(false);

    const onSubmit = async (data) => {
        try {
            const res = await login(data);
            setAuth(res.data.token);
            navigate('/');
        } catch (err) {
            setError('root', {
                message: err.response?.data?.message || 'Login gagal',
            });
        }
    };

    return (
        <div className="h-screen bg-gray-100 flex items-center justify-center">
            <div className="bg-white rounded-sm shadow-md p-8 w-full max-w-sm">
                <div className="text-center mb-6">
                    <h1 className="text-3xl text-gray-700 text-left font-stretch-75% tracking-wide">Medeva</h1>
                    <p className="text-xs text-gray-500 mt-1 text-left">
                        Selamat datang di Medeva! Silakan login untuk melanjutkan.
                    </p>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1 tracking-tight">
                            Klinik ID <span className="text-red-500">*</span>
                        </label>
                        <input
                            {...register('kode_auth')}
                            placeholder="Masukkan Klinik ID"
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                        {errors.kode_auth && (
                            <p className="text-red-500 text-xs mt-1">{errors.kode_auth.message}</p>
                        )}
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1 tracking-tight">
                            User ID <span className="text-red-500">*</span>
                        </label>
                        <input
                            {...register('username')}
                            placeholder="Masukkan User ID"
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                        {errors.username && (
                            <p className="text-red-500 text-xs mt-1">{errors.username.message}</p>
                        )}
                    </div>

                    <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">
                            Password <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                            <input
                                {...register('password')}
                                type={showPassword ? 'text' : 'password'}
                                placeholder="Masukkan Password"
                                className="w-full border border-gray-300 rounded-lg px-3 py-2 pr-9 text-xs focus:outline-none focus:ring-2 focus:ring-primary"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword((prev) => !prev)}
                                className="absolute inset-y-0 right-0 flex items-center px-3 text-gray-400 hover:text-gray-600"
                                tabIndex={-1}
                            >
                                {showPassword ? (
                                    <EyeOff className="h-4 w-4" />
                                ) : (
                                    <Eye className="h-4 w-4" />
                                )}
                            </button>
                        </div>
                        {errors.password && (
                            <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>
                        )}
                    </div>

                    {errors.root && (
                        <p className="text-red-500 text-xs text-center">{errors.root.message}</p>
                    )}

                    <p className="text-xs font-bold text-left text-gray-500">Lupa Password?</p>
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-primary hover:bg-primary/90 text-white font-semibold py-2 rounded-lg text-xs transition disabled:opacity-60"
                    >
                        {isSubmitting ? 'Memuat...' : 'Masuk'}
                    </button>
                </form>
                <p className="text-xs font-bold text-right text-gray-500 mt-4">{'Masuk ke medeva apotek >'}</p>
            </div>
        </div >
    );
}