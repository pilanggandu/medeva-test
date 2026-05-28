import { useAuth } from '../context/AuthContext.jsx';
import { useState, useRef, useEffect } from 'react';
import { LogOut, User } from 'lucide-react';

export default function Navbar() {
    const { user, logout } = useAuth();
    const [open, setOpen] = useState(false);
    const dropdownRef = useRef(null);

    useEffect(() => {
        const handler = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setOpen(false);
            }
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);

    return (
        <header className="fixed top-0 left-0 md:left-14 right-0 h-14 bg-white border-b border-gray-200 flex items-center justify-between px-4 md:px-6 z-10">
            <span className="text-sm font-semibold text-gray-700">{user?.nama_klinik}</span>

            <span className="absolute left-1/2 -translate-x-1/2 font-bold text-gray-600 text-lg">
                Medeva Mint
            </span>

            <div className="flex items-center gap-3">
                <div className="relative" ref={dropdownRef}>
                    <button
                        onClick={() => setOpen((v) => !v)}
                        className="flex items-center justify-center gap-2 px-2 py-1 transition"
                    >
                        <div className="text-right hidden sm:block">
                            <p className="text-xs font-semibold text-gray-700 leading-tight">{user?.nama_lengkap}</p>
                            <p className="text-[10px] text-gray-400">{user?.is_admin ? 'Admin' : 'User'}</p>
                        </div>
                        <div className="w-8 h-8 rounded-full bg-gray-700 text-white text-xs font-bold flex items-center justify-center shrink-0">
                            {user?.nama_lengkap?.charAt(0).toUpperCase()}
                        </div>
                    </button>

                    {open && (
                        <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg py-1 z-50">
                            <button
                                onClick={logout}
                                className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition"
                            >
                                <LogOut size={14} />
                                Keluar
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}
