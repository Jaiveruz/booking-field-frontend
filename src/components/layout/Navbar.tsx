'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/auth';
import { UserRole } from '@/types';
import { Menu, X, LogOut, User, Calendar, MapPin, LayoutDashboard } from 'lucide-react';
import { useState } from 'react';

export function Navbar() {
  const { user, logout, isLoaded } = useAuthStore();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  const isOwnerOrAdmin = user?.role === UserRole.OWNER || user?.role === UserRole.ADMIN;

  return (
    <nav className="bg-white border-b border-emerald-100 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl text-emerald-600">
            <MapPin className="w-5 h-5" />
            CourtBook
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6">
            <Link href="/venues" className="text-gray-600 hover:text-emerald-600 flex items-center gap-1 text-sm">
              <MapPin className="w-4 h-4" /> Canchas
            </Link>
            {isLoaded && user && (
              <>
                <Link href="/reservations" className="text-gray-600 hover:text-emerald-600 flex items-center gap-1 text-sm">
                  <Calendar className="w-4 h-4" /> Mis Reservas
                </Link>
                {isOwnerOrAdmin && (
                  <Link href="/dashboard" className="text-gray-600 hover:text-emerald-600 flex items-center gap-1 text-sm">
                    <LayoutDashboard className="w-4 h-4" /> Dashboard
                  </Link>
                )}
                <div className="flex items-center gap-3 border-l pl-4 ml-2">
                  <span className="text-sm text-gray-500 flex items-center gap-1">
                    <User className="w-4 h-4" />
                    {user.email}
                    <span className="ml-1 text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-medium">
                      {user.role}
                    </span>
                  </span>
                  <button
                    onClick={handleLogout}
                    className="text-sm text-red-500 hover:text-red-700 flex items-center gap-1"
                  >
                    <LogOut className="w-4 h-4" /> Salir
                  </button>
                </div>
              </>
            )}
            {isLoaded && !user && (
              <div className="flex items-center gap-3">
                <Link href="/auth/login" className="text-sm text-gray-600 hover:text-emerald-600">
                  Iniciar sesión
                </Link>
                <Link
                  href="/auth/register"
                  className="text-sm bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition"
                >
                  Registrarse
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-md text-gray-500 hover:text-gray-700"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white px-4 py-4 space-y-3">
          <Link href="/venues" className="block text-gray-600 hover:text-emerald-600" onClick={() => setMenuOpen(false)}>
            Canchas
          </Link>
          {isLoaded && user ? (
            <>
              <Link href="/reservations" className="block text-gray-600 hover:text-emerald-600" onClick={() => setMenuOpen(false)}>
                Mis Reservas
              </Link>
              {isOwnerOrAdmin && (
                <Link href="/dashboard" className="block text-gray-600 hover:text-emerald-600" onClick={() => setMenuOpen(false)}>
                  Dashboard
                </Link>
              )}
              <div className="pt-2 border-t">
                <p className="text-sm text-gray-500 mb-2">{user.email}</p>
                <button onClick={handleLogout} className="text-sm text-red-500 flex items-center gap-1">
                  <LogOut className="w-4 h-4" /> Cerrar sesión
                </button>
              </div>
            </>
          ) : (
            <div className="pt-2 border-t space-y-2">
              <Link href="/auth/login" className="block text-gray-600 hover:text-emerald-600" onClick={() => setMenuOpen(false)}>
                Iniciar sesión
              </Link>
              <Link href="/auth/register" className="block text-emerald-600 font-medium" onClick={() => setMenuOpen(false)}>
                Registrarse
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
