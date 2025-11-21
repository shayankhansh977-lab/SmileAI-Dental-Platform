import React from 'react';
import { Smile, LayoutDashboard, Calendar, CreditCard, Stethoscope, LogOut } from 'lucide-react';
import { UserProfile } from '../types';

interface NavbarProps {
  currentView: string;
  setCurrentView: (view: string) => void;
  user: UserProfile | null;
  onLogout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentView, setCurrentView, user, onLogout }) => {
  const navItems = [
    { id: 'HOME', label: 'Home', icon: null },
    { id: 'SERVICES', label: 'Services', icon: <Stethoscope className="w-4 h-4" /> },
    { id: 'PRICING', label: 'Pricing', icon: <CreditCard className="w-4 h-4" /> },
    ...(user ? [
      { id: 'DASHBOARD', label: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
      { id: 'APPOINTMENTS', label: 'Appointments', icon: <Calendar className="w-4 h-4" /> },
    ] : []),
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <div 
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => setCurrentView('HOME')}
        >
          <div className="bg-blue-600 p-2 rounded-lg text-white">
            <Smile className="w-6 h-6" />
          </div>
          <span className="text-slate-800 font-bold text-xl tracking-tight">Smile<span className="text-blue-600">AI</span></span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setCurrentView(item.id)}
              className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                currentView === item.id ? 'text-blue-600' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </div>

        {/* Auth Actions */}
        <div className="flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-4">
               <div className="hidden sm:block text-right">
                 <div className="text-sm text-slate-800 font-bold">{user.name}</div>
                 <div className="text-xs text-slate-500 capitalize">{user.role.toLowerCase()}</div>
               </div>
               <button 
                onClick={onLogout}
                className="p-2 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-red-500 transition-colors"
                title="Logout"
               >
                 <LogOut className="w-5 h-5" />
               </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setCurrentView('LOGIN')}
                className="text-slate-600 hover:text-blue-600 font-medium text-sm"
              >
                Log In
              </button>
              <button 
                onClick={() => setCurrentView('LOGIN')}
                className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full text-sm font-bold transition-all shadow-lg shadow-blue-600/20"
              >
                Get Started
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;