// src/components/Navbar.js
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link, useLocation } from 'react-router-dom';
import { LogOut, BarChart3, Package, ArrowDownCircle, ArrowUpCircle, List } from 'lucide-react';

export default function Navbar() {
  const { logout } = useAuth();
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Dashboard', icon: BarChart3 },
    { path: '/stock', label: 'État du Stock', icon: List },
    { path: '/produits', label: 'Produits', icon: Package },
    { path: '/entrees', label: 'Bons d\'Entrée', icon: ArrowDownCircle },
    { path: '/sorties', label: 'Bons de Sortie', icon: ArrowUpCircle },
  ];

  const handleLogout = () => {
    if (window.confirm("Se déconnecter ?")) {
      logout();
      window.location.href = '/login';
    }
  };

  return (
    <nav className="bg-white border-b shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-8 py-5">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 bg-indigo-600 rounded-2xl flex items-center justify-center text-white text-3xl">🏪</div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Projet14</h1>
              <p className="text-xs text-gray-500 -mt-1">Gestion de Stock</p>
            </div>
          </div>

          {/* Navigation */}
          <div className="hidden md:flex bg-gray-100 rounded-3xl p-1">
            {navItems.map(({ path, label, icon: Icon }) => (
              <Link
                key={path}
                to={path}
                className={`px-6 py-3 rounded-3xl flex items-center gap-3 text-sm font-medium transition-all ${
                  location.pathname === path 
                    ? 'bg-white shadow text-indigo-700' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Icon size={20} />
                {label}
              </Link>
            ))}
          </div>

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-5 py-3 text-red-600 hover:bg-red-50 rounded-2xl transition"
          >
            <LogOut size={20} />
            <span className="hidden sm:inline">Déconnexion</span>
          </button>
        </div>
      </div>
    </nav>
  );
}