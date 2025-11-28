import React from 'react';
import GlassCard from '../components/GlassCard';
import FuturisticButton from '../components/FuturisticButton';
import { User } from '../types';

interface UserScreenProps {
  user: User;
  onLogout: () => void;
}

const UserScreen: React.FC<UserScreenProps> = ({ user, onLogout }) => {
  return (
    <div className="p-4 space-y-6 pb-24">
        <div className="flex flex-col items-center pt-8 mb-6">
            <div className="w-24 h-24 bg-gradient-to-br from-sky-400 to-blue-600 rounded-full flex items-center justify-center mb-4 shadow-xl shadow-sky-900/50">
                <span className="text-3xl font-bold text-white">{user.nombre.charAt(0)}</span>
            </div>
            <h2 className="text-2xl font-bold text-white">{user.nombre}</h2>
            <p className="text-sky-400 text-sm">Ciudadano Verificado</p>
        </div>

        <GlassCard className="space-y-4">
            <div className="flex justify-between border-b border-slate-700 pb-2">
                <span className="text-slate-400">Usuario</span>
                <span className="text-white">{user.username}</span>
            </div>
            <div className="flex justify-between border-b border-slate-700 pb-2">
                <span className="text-slate-400">Ciudad</span>
                <span className="text-white">{user.ciudad}</span>
            </div>
            <div className="flex justify-between border-b border-slate-700 pb-2">
                <span className="text-slate-400">Zona Policial</span>
                <span className="text-white">Zona {user.zonaPolicial}</span>
            </div>
            <div className="flex justify-between">
                <span className="text-slate-400">Nivel de Confianza</span>
                <span className="text-emerald-400 font-bold">98%</span>
            </div>
        </GlassCard>

        <div className="space-y-3">
            <button className="w-full bg-slate-800 p-4 rounded-lg flex justify-between items-center text-slate-300 hover:text-white hover:bg-slate-700 transition">
                <span>🔔 Notificaciones</span>
                <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">3</span>
            </button>
            <button className="w-full bg-slate-800 p-4 rounded-lg flex justify-between items-center text-slate-300 hover:text-white hover:bg-slate-700 transition">
                <span>🛡️ Mis Dispositivos</span>
            </button>
            <button className="w-full bg-slate-800 p-4 rounded-lg flex justify-between items-center text-slate-300 hover:text-white hover:bg-slate-700 transition">
                <span>⚙️ Configuración</span>
            </button>
        </div>

        <FuturisticButton variant="danger" onClick={onLogout}>
            CERRAR SESIÓN
        </FuturisticButton>
    </div>
  );
};

export default UserScreen;