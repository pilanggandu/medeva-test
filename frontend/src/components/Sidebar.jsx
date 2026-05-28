import { NavLink } from 'react-router-dom';
import { Building } from 'lucide-react';

export default function Sidebar() {
    return (
        <aside className="hidden md:flex flex-col w-14 bg-white border-r border-gray-200 items-center py-4 fixed h-full z-10">
            <NavLink to="/"
                className={({ isActive }) =>
                    `flex flex-col items-center justify-center gap-1 w-full h-12 text-xs relative transition
                    ${isActive ? 'text-primary' : 'text-gray-400 hover:text-gray-600'}`
                }
            >
                {({ isActive }) => (
                    <>
                        {isActive && <span className="absolute left-0 top-0 bottom-0 w-1 bg-primary" />}
                        <Building size={12} />
                        <span className="text-[8px] leading-tight text-center">Rawat Inap</span>
                    </>
                )}
            </NavLink>
        </aside>
    );
}
