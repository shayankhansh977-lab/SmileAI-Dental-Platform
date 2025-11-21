import React, { useState } from 'react';
import { UserProfile, Role } from '../types';
import { Smile } from 'lucide-react';

interface AuthProps {
  onLogin: (user: UserProfile) => void;
}

const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [role, setRole] = useState<Role>('PATIENT');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mockUser: UserProfile = {
      id: 'u-' + Math.random().toString(36).substr(2, 9),
      name: isLogin ? (role === 'DENTIST' ? 'Dr. Alice Baker' : 'John Doe') : formData.name,
      email: formData.email,
      role: role,
      avatar: '',
      clinicName: role === 'DENTIST' ? 'Downtown Smiles' : undefined
    };
    onLogin(mockUser);
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center px-4 bg-slate-50">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl border border-slate-100">
        <div className="flex justify-center mb-6">
          <div className="bg-blue-600 p-3 rounded-xl text-white shadow-lg shadow-blue-600/30">
            <Smile className="w-8 h-8" />
          </div>
        </div>
        
        <h2 className="text-2xl font-bold text-slate-900 mb-2 text-center">
          {isLogin ? 'Welcome Back' : 'Create Account'}
        </h2>
        <p className="text-slate-500 text-center mb-8">
          {isLogin ? 'Access your dental dashboard.' : 'Join thousands of healthy smiles.'}
        </p>

        {/* Role Toggles */}
        {!isLogin && (
          <div className="flex bg-slate-100 p-1 rounded-lg mb-6">
            <button 
              type="button"
              onClick={() => setRole('PATIENT')}
              className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${role === 'PATIENT' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500'}`}
            >
              Patient
            </button>
            <button 
              type="button"
              onClick={() => setRole('DENTIST')}
              className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${role === 'DENTIST' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500'}`}
            >
              Dentist
            </button>
          </div>
        )}
        {isLogin && (
             <div className="flex justify-center gap-4 mb-6">
                <label className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name="loginRole" checked={role === 'PATIENT'} onChange={() => setRole('PATIENT')} className="accent-blue-600" />
                    <span className="text-sm text-slate-700">I am a Patient</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name="loginRole" checked={role === 'DENTIST'} onChange={() => setRole('DENTIST')} className="accent-blue-600" />
                    <span className="text-sm text-slate-700">I am a Dentist</span>
                </label>
             </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
             <input 
              type="text" 
              required 
              placeholder="Full Name" 
              className="w-full bg-white border border-slate-300 rounded-lg p-3 text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none transition-all"
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
            />
          )}
          <input 
            type="email" 
            required 
            placeholder="Email Address" 
            className="w-full bg-white border border-slate-300 rounded-lg p-3 text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none transition-all"
            value={formData.email}
            onChange={e => setFormData({...formData, email: e.target.value})}
          />
          <input 
            type="password" 
            required 
            placeholder="Password" 
            className="w-full bg-white border border-slate-300 rounded-lg p-3 text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none transition-all"
            value={formData.password}
            onChange={e => setFormData({...formData, password: e.target.value})}
          />

          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition-all shadow-lg shadow-blue-600/20 mt-2">
            {isLogin ? 'Log In' : 'Get Started'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <button 
            onClick={() => setIsLogin(!isLogin)}
            className="text-slate-500 hover:text-blue-600 text-sm transition-colors font-medium"
          >
            {isLogin ? "New to SmileAI? Create account" : "Already have an account? Log in"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Auth;