
import React, { useState } from 'react';
import GlassCard from '../components/GlassCard';
import FuturisticButton from '../components/FuturisticButton';
import FuturisticInput from '../components/FuturisticInput';
import { loginEmpresaSupabase } from '../services/corporateService';
import { EmpresaEntity } from '../types';

interface EmpresaLoginProps {
  onLogin: (empresa: EmpresaEntity) => void;
  onBack: () => void;
  showToast: (msg: string, type: 'success' | 'error') => void;
}

const EmpresaLoginScreen: React.FC<EmpresaLoginProps> = ({ onLogin, onBack, showToast }) => {
  const [usuario, setUsuario] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const empresa = await loginEmpresaSupabase(usuario, password);
      onLogin(empresa);
    } catch (error: any) {
      showToast(error.message || 'Error de acceso', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-slate-950">
       <button onClick={onBack} className="absolute top-4 left-4 text-slate-400 hover:text-white">← Volver</button>
      <GlassCard className="w-full max-w-md border-emerald-500/30">
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-emerald-900 rounded-full flex items-center justify-center mx-auto mb-3">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-emerald-400">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
            </svg>
          </div>
          <h2 className="text-2xl font-extrabold text-white">ACCESO EMPRESARIAL</h2>
          <p className="text-emerald-500 text-sm font-bold">SEGURIDAD PRIVADA & RESPUESTA</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="bg-emerald-900/20 border border-emerald-500/20 p-3 rounded text-xs text-emerald-200 text-center">
            Ingrese con las credenciales asignadas por la administración central.
          </div>
          <FuturisticInput
            label="Usuario Empresa"
            id="emp-user"
            value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
          />
          <FuturisticInput
            label="Contraseña"
            id="emp-pass"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <FuturisticButton type="submit" loading={loading} className="!bg-emerald-600 hover:!bg-emerald-500">
            INGRESAR AL SISTEMA
          </FuturisticButton>
        </form>
      </GlassCard>
    </div>
  );
};

export default EmpresaLoginScreen;
