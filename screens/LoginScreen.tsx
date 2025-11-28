
import React, { useState } from 'react';
import GlassCard from '../components/GlassCard';
import FuturisticButton from '../components/FuturisticButton';
import FuturisticInput from '../components/FuturisticInput';
import { loginUser } from '../services/authEmpresas';
import { User, Screen } from '../types';

interface LoginScreenProps {
  onLogin: (user: User) => void;
  onNavigate: (screen: Screen) => void;
  showToast: (msg: string, type: 'success' | 'error') => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin, onNavigate, showToast }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showCorporateMenu, setShowCorporateMenu] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !password) return;
    setLoading(true);
    try {
      const user = await loginUser(username, password);
      onLogin(user);
      showToast(`Bienvenido, ${user.nombre}`, 'success');
    } catch (err: any) {
      showToast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-slate-950">
        {/* Background Effects */}
        <div className="absolute -top-20 -left-20 w-64 h-64 bg-sky-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 -right-10 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl"></div>

      <GlassCard className="w-full max-w-md relative z-10">
        <div className="text-center mb-8">
            <div className="w-20 h-20 bg-gradient-to-tr from-sky-500 to-blue-700 rounded-2xl mx-auto mb-4 flex items-center justify-center shadow-lg shadow-sky-500/30">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10 text-white">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z" />
                </svg>
            </div>
            <h1 className="text-3xl font-extrabold text-white">SENTINEL AI</h1>
            <p className="text-slate-400 mt-2">Seguridad Ciudadana Inteligente</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <FuturisticInput
            label="Usuario Ciudadano"
            id="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Ingrese su usuario"
          />
          <FuturisticInput
            label="Contraseña"
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
          />
          
          <FuturisticButton type="submit" loading={loading}>
            INGRESAR
          </FuturisticButton>
        </form>

        <div className="mt-8 flex flex-col items-center gap-2">
            <button 
                onClick={() => setShowCorporateMenu(!showCorporateMenu)}
                className="text-xs text-slate-600 hover:text-slate-400 transition underline decoration-dotted"
            >
                Acceso Corporativo & Administrativo
            </button>

            {showCorporateMenu && (
                <div className="flex gap-4 mt-2 animate-fade-in bg-slate-900/80 p-3 rounded-lg border border-slate-700 shadow-xl">
                    <button 
                        onClick={() => onNavigate(Screen.AdminLogin)}
                        className="text-xs font-bold text-sky-500 hover:text-sky-300 px-3 py-2 border border-sky-900 rounded bg-sky-900/10 hover:bg-sky-900/30 transition"
                    >
                        👨‍💻 ADMIN
                    </button>
                    <div className="w-px bg-slate-700"></div>
                    <button 
                        onClick={() => onNavigate(Screen.EmpresaLogin)}
                        className="text-xs font-bold text-emerald-500 hover:text-emerald-300 px-3 py-2 border border-emerald-900 rounded bg-emerald-900/10 hover:bg-emerald-900/30 transition"
                    >
                        🏢 EMPRESA
                    </button>
                </div>
            )}
        </div>
      </GlassCard>
    </div>
  );
};

export default LoginScreen;
