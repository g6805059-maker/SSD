
import React, { useState } from 'react';
import GlassCard from '../components/GlassCard';
import FuturisticButton from '../components/FuturisticButton';
import FuturisticInput from '../components/FuturisticInput';
import { loginAdminSupabase } from '../services/corporateService';
import { AdminEntity } from '../types';

interface AdminLoginProps {
  onLogin: (admin: AdminEntity) => void;
  onBack: () => void;
  showToast: (msg: string, type: 'success' | 'error') => void;
}

const AdminLoginScreen: React.FC<AdminLoginProps> = ({ onLogin, onBack, showToast }) => {
  const [usuario, setUsuario] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!usuario.trim() || !password.trim()) {
        showToast('Por favor ingrese usuario y contraseña', 'error');
        return;
    }

    setLoading(true);
    try {
      const admin = await loginAdminSupabase(usuario, password);
      onLogin(admin);
    } catch (error: any) {
      showToast(error.message || 'Error de acceso', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-slate-950 relative overflow-hidden">
       {/* Background decorative elements */}
       <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-sky-500 to-transparent opacity-50"></div>
       <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-sky-900/10 rounded-full blur-3xl pointer-events-none"></div>
       <div className="absolute top-10 -right-20 w-80 h-80 bg-blue-900/10 rounded-full blur-3xl pointer-events-none"></div>
       
       <button 
            onClick={onBack} 
            className="absolute top-6 left-6 flex items-center gap-2 text-slate-400 hover:text-white transition-colors z-20 group"
       >
            <div className="p-2 rounded-full bg-slate-800/50 border border-slate-700 group-hover:bg-sky-600/20 group-hover:border-sky-500/50 transition-all">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
                </svg>
            </div>
            <span className="font-medium text-sm hidden sm:block">Volver al Inicio</span>
       </button>

      <GlassCard className="w-full max-w-md border-sky-500/30 relative z-10 shadow-[0_0_50px_rgba(14,165,233,0.1)]">
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-sky-500/20 shadow-lg shadow-sky-900/20">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10 text-sky-400">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 0 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
            </svg>
          </div>
          <h2 className="text-3xl font-black text-white tracking-tight">ADMINISTRADOR</h2>
          <div className="flex items-center justify-center gap-2 mt-2">
             <div className="h-1 w-1 bg-sky-500 rounded-full animate-pulse"></div>
             <p className="text-sky-500 text-xs font-bold tracking-widest uppercase">Acceso Maestro</p>
             <div className="h-1 w-1 bg-sky-500 rounded-full animate-pulse"></div>
          </div>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <FuturisticInput
            label="Usuario"
            id="admin-user"
            value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
            placeholder="Ingrese su usuario"
            autoComplete="off"
          />
          <FuturisticInput
            label="Contraseña"
            id="admin-pass"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••••••"
          />
          <FuturisticButton type="submit" loading={loading} className="mt-2">
            DESBLOQUEAR SISTEMA
          </FuturisticButton>
        </form>
        
        <p className="mt-6 text-center text-[10px] text-slate-500">
            ⚠️ El acceso no autorizado será rastreado y reportado a las autoridades.
        </p>
      </GlassCard>
    </div>
  );
};

export default AdminLoginScreen;
