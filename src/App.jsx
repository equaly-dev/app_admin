import React from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import Login from './Login.jsx';
import Register from './Register.jsx';
import AdminDashboard from './AdminDashboard.jsx';
import UsersAdmin from './UsersAdmin.jsx';
import {
  Squares2X2Icon,
  UsersIcon,
  MagnifyingGlassIcon,
  BellIcon,
  ArrowRightOnRectangleIcon,
  Bars3Icon,
  XMarkIcon
} from '@heroicons/react/24/outline';

function Sidebar({ isOpen, setIsOpen }) {
  const location = useLocation();
  const currentPath = location.pathname;

  const mainMenu = [
    { icon: <Squares2X2Icon className="w-5 h-5" />, name: 'Resumen Admin', path: '/' },
    { icon: <UsersIcon className="w-5 h-5" />, name: 'Usuarios & Inversiones', path: '/users' },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar Content */}
      <div className={`fixed md:static inset-y-0 left-0 z-50 w-64 bg-surface h-full flex flex-col border-r border-borderC shrink-0 transform ${isOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0 transition-transform duration-300 ease-in-out`}>
        <div className="p-6 flex items-center justify-between gap-3">
          <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity" onClick={() => setIsOpen(false)}>
            <img src="/images/equaly-logo.png" alt="Equaly Logo" className="w-8 h-8 object-contain" />
            <span className="text-xl font-bold uppercase tracking-wide">Admin</span>
          </Link>
          <button className="md:hidden text-gray-400 hover:text-white" onClick={() => setIsOpen(false)}>
            <XMarkIcon className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-1 px-4 py-4 space-y-8">
          <div>
            <ul className="space-y-2">
              {mainMenu.map((item, i) => {
                const isActive = currentPath === item.path;
                return (
                  <li key={i}>
                    <Link to={item.path} className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${isActive ? 'bg-accent text-white shadow-[0_0_15px_rgba(59,130,246,0.2)]' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}>
                      {item.icon}
                      {item.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="p-4">
          <button onClick={() => { localStorage.removeItem('equaly_token'); window.location.href = '/login'; }} className="w-full flex items-center justify-center gap-2 bg-red-500/10 hover:bg-red-500/20 text-red-500 font-bold py-2.5 rounded-xl text-sm transition-colors border border-red-500/20">
            <ArrowRightOnRectangleIcon className="w-5 h-5" />
            Cerrar Sesión
          </button>
        </div>
      </div>
    </>
  );
}

function Topbar({ toggleSidebar }) {
  return (
    <div className="h-20 bg-background flex flex-col justify-center px-4 md:px-10 border-b border-borderC shrink-0">
      <div className="flex justify-between items-center w-full">
        <div className="flex items-center gap-4">
          <button
            onClick={toggleSidebar}
            className="md:hidden text-gray-400 hover:text-white transition-colors"
          >
            <Bars3Icon className="w-6 h-6" />
          </button>

          <div className="relative w-full max-w-sm hidden sm:block">
            <MagnifyingGlassIcon className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              type="text"
              placeholder="Buscar usuarios, transacciones..."
              className="w-full bg-surface border border-borderC rounded-xl pl-12 pr-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-accent"
            />
          </div>
        </div>

        <div className="flex items-center gap-4 md:gap-6">
          <button className="relative text-gray-400 hover:text-white transition-colors">
            <BellIcon className="w-6 h-6" />
            <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 border-2 border-background rounded-full"></span>
          </button>

          <div className="h-8 w-px bg-borderC"></div>

          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-sm font-bold text-white leading-none">Admin</p>
              <span className="text-[10px] text-green-500 bg-green-500/10 px-2 py-0.5 rounded-full font-bold">ROOT</span>
            </div>
            <div className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center text-white font-bold border-2 border-borderC">
              AD
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = React.useState(false);
  const [loading, setLoading] = React.useState(true);
  const [sidebarOpen, setSidebarOpen] = React.useState(false);
  const location = useLocation();

  const isAuthRoute = location.pathname === '/login' || location.pathname === '/register';

  React.useEffect(() => {
    const token = localStorage.getItem('equaly_token');

    if (isAuthRoute) {
      if (token) {
        window.location.href = '/';
      } else {
        setLoading(false);
      }
      return;
    }

    if (!token) {
      window.location.href = '/login';
    } else {
      setIsAuthenticated(true);
      setLoading(false);
    }
  }, [location.pathname, isAuthRoute]);

  if (loading) {
    return (
      <div className="h-screen w-full bg-background flex items-center justify-center text-white font-sans">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-400 font-bold">Cargando modo administrador...</p>
        </div>
      </div>
    );
  }

  if (isAuthRoute) {
    return (
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    );
  }

  return (
    <div className="h-screen w-full bg-background flex overflow-hidden font-sans relative">
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      <div className="flex-1 flex flex-col min-w-0 md:ml-0">
        <Topbar toggleSidebar={() => setSidebarOpen(true)} />
        <Routes>
          <Route path="/" element={<AdminDashboard />} />
          <Route path="/users" element={<UsersAdmin />} />
        </Routes>
      </div>
    </div>
  );
}
