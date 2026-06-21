'use client';

import Link from 'next/link';
import { useAuthStore } from '@/app/lib/auth-store';
import { useRouter } from 'next/navigation';

export function Header() {
  const { user, logout } = useAuthStore();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  return (
    <header className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/dashboard" className="flex items-center gap-2">
            <div className="text-2xl font-bold text-blue-600">EmpresaPro</div>
          </Link>

          {user && (
            <div className="flex items-center gap-6">
              <nav className="hidden md:flex gap-6">
                <Link href="/dashboard" className="text-gray-700 hover:text-blue-600 font-medium">
                  Dashboard
                </Link>
                <Link href="/clientes" className="text-gray-700 hover:text-blue-600 font-medium">
                  Clientes
                </Link>
                <Link href="/produtos" className="text-gray-700 hover:text-blue-600 font-medium">
                  Produtos
                </Link>
                <Link href="/pedidos" className="text-gray-700 hover:text-blue-600 font-medium">
                  Pedidos
                </Link>
                <Link href="/financeiro" className="text-gray-700 hover:text-blue-600 font-medium">
                  Financeiro
                </Link>
              </nav>

              <div className="flex items-center gap-4">
                <span className="text-gray-700 text-sm">{user.nome}</span>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 font-medium"
                >
                  Sair
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
