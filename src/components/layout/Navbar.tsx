import { Link, NavLink } from "react-router-dom";
import { Search } from "lucide-react";

export default function Navbar() {
    return (
        <header className="sticky top-0 z-50 border-b border-slate-200 bg-white">
            <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
                <Link to="/" className="text-xl font-bold text-blue-700">
                    CASN<span className="text-slate-800">Portal</span>
                </Link>

                <div className="hidden items-center gap-8 md:flex">
                    <NavLink to="/" className="text-sm font-medium">
                        Beranda
                    </NavLink>

                    <NavLink to="/instansi" className="text-sm font-medium">
                        Daftar Instansi
                    </NavLink>
                </div>

                <Link
                    to="/instansi"
                    className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                >
                    <Search size={16} />
                    Cari Formasi
                </Link>
            </nav>
        </header>
    );
}