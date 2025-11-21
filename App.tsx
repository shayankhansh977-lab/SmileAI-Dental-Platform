import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Dashboard from './components/Dashboard';
import Appointments from './components/Schedule'; // Aliased as Schedule in file system but logic is Appointments
import Services from './components/Services';
import Pricing from './components/Pricing';
import Auth from './components/Auth';
import { UserProfile } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<string>('HOME');
  const [user, setUser] = useState<UserProfile | null>(null);

  const handleLogin = (loggedInUser: UserProfile) => {
    setUser(loggedInUser);
    setCurrentView('DASHBOARD');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentView('HOME');
  };

  const renderView = () => {
    switch (currentView) {
      case 'HOME':
        return <Hero onJoin={() => setCurrentView(user ? 'APPOINTMENTS' : 'LOGIN')} />;
      case 'SERVICES':
        return <Services />;
      case 'PRICING':
        return <Pricing />;
      case 'LOGIN':
        return <Auth onLogin={handleLogin} />;
      case 'DASHBOARD':
        return user ? <Dashboard user={user} /> : <Auth onLogin={handleLogin} />;
      case 'APPOINTMENTS':
        return <Appointments />;
      default:
        return <Hero onJoin={() => setCurrentView('LOGIN')} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <Navbar 
        currentView={currentView} 
        setCurrentView={setCurrentView} 
        user={user} 
        onLogout={handleLogout} 
      />
      
      <main className="animate-fade-in">
        {renderView()}
      </main>

      <footer className="bg-white border-t border-slate-200 py-12 mt-12">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8 text-sm">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
               <div className="text-blue-600 font-bold text-lg">SmileAI</div>
            </div>
            <p className="text-slate-500 max-w-xs">
              Revolutionizing dental care with advanced Artificial Intelligence. 
              Diagnosis, management, and care—unified.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-slate-900 mb-4">Platform</h4>
            <ul className="space-y-2 text-slate-500">
              <li className="hover:text-blue-600 cursor-pointer">For Patients</li>
              <li className="hover:text-blue-600 cursor-pointer">For Clinics</li>
              <li className="hover:text-blue-600 cursor-pointer">Pricing</li>
              <li className="hover:text-blue-600 cursor-pointer">API Docs</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-slate-900 mb-4">Legal</h4>
            <ul className="space-y-2 text-slate-500">
              <li className="hover:text-blue-600 cursor-pointer">Privacy Policy</li>
              <li className="hover:text-blue-600 cursor-pointer">Terms of Service</li>
              <li className="hover:text-blue-600 cursor-pointer">HIPAA Compliance</li>
            </ul>
          </div>
        </div>
        <div className="container mx-auto px-4 mt-12 pt-8 border-t border-slate-100 text-center text-slate-400 text-xs">
          © 2025 SmileAI Dental Systems. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default App;