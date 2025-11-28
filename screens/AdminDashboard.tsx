
import React, { useState, useEffect } from 'react';
import GlassCard from '../components/GlassCard';
import FuturisticButton from '../components/FuturisticButton';
import FuturisticInput from '../components/FuturisticInput';
import { AdminEntity, EmpresaEntity, ReporteEmpresarial } from '../types';
import { createEmpresa, getEmpresas, toggleEmpresaStatus, getSystemStats, getAllPriorityReports } from '../services/corporateService';

interface AdminDashboardProps {
  admin: AdminEntity;
  onLogout: () => void;
  showToast: (msg: string, type: 'success' | 'error') => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ admin, onLogout, showToast }) => {
  const [activeTab, setActiveTab] = useState<'empresas' | 'stats' | 'reportes'>('empresas');
  const [empresas, setEmpresas] = useState<EmpresaEntity[]>([]);
  const [reportes, setReportes] = useState<ReporteEmpresarial[]>([]);
  const [stats, setStats] = useState({ empresas: 0, reportes: 0, nivelRiesgo: 'MEDIO' });
  
  // New Company Form State
  const [isCreating, setIsCreating] = useState(false);
  const [newEmpresa, setNewEmpresa] = useState({ nombre: '', usuario: '', password: '', contacto: '', correo: '', zonas: '' });

  const loadData = async () => {
    try {
      const [empData, repData, stData] = await Promise.all([
        getEmpresas(),
        getAllPriorityReports(),
        getSystemStats()
      ]);
      setEmpresas(empData);
      setReportes(repData);
      setStats(stData);
    } catch (error) {
      showToast('Error cargando datos', 'error');
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCreateEmpresa = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createEmpresa({
        nombre: newEmpresa.nombre,
        usuario: newEmpresa.usuario,
        password_hash: newEmpresa.password,
        contacto: newEmpresa.contacto,
        correo: newEmpresa.correo,
        zonas_autorizadas: newEmpresa.zonas.split(',').map(n => parseInt(n.trim())),
        estado: 'activo'
      });
      showToast('Empresa creada exitosamente', 'success');
      setIsCreating(false);
      setNewEmpresa({ nombre: '', usuario: '', password: '', contacto: '', correo: '', zonas: '' });
      loadData();
    } catch (error: any) {
      showToast(error.message, 'error');
    }
  };

  const toggleStatus = async (id: string, current: string) => {
    try {
      await toggleEmpresaStatus(id, current);
      loadData();
    } catch (error) {
      showToast('Error actualizando estado', 'error');
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-4 pb-20">
      <header className="flex justify-between items-center mb-6">
        <div>
           <h1 className="text-2xl font-bold text-sky-500">PANEL MAESTRO</h1>
           <p className="text-xs text-slate-400">ADMINISTRADOR: {admin.usuario}</p>
        </div>
        <button onClick={onLogout} className="text-xs bg-red-900/30 text-red-400 px-3 py-1 rounded border border-red-800">
          Cerrar Sesión
        </button>
      </header>

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        <button onClick={() => setActiveTab('empresas')} className={`flex-1 py-2 rounded font-bold text-sm ${activeTab === 'empresas' ? 'bg-sky-600' : 'bg-slate-800 text-slate-400'}`}>🏢 Empresas</button>
        <button onClick={() => setActiveTab('reportes')} className={`flex-1 py-2 rounded font-bold text-sm ${activeTab === 'reportes' ? 'bg-sky-600' : 'bg-slate-800 text-slate-400'}`}>🚨 Alertas Globales</button>
        <button onClick={() => setActiveTab('stats')} className={`flex-1 py-2 rounded font-bold text-sm ${activeTab === 'stats' ? 'bg-sky-600' : 'bg-slate-800 text-slate-400'}`}>📊 Estadísticas</button>
      </div>

      {activeTab === 'empresas' && (
        <div className="space-y-4">
          {!isCreating ? (
             <FuturisticButton onClick={() => setIsCreating(true)}>+ NUEVA EMPRESA</FuturisticButton>
          ) : (
             <GlassCard className="border-sky-500/50">
                <h3 className="font-bold text-sky-400 mb-4">Registrar Empresa de Seguridad</h3>
                <form onSubmit={handleCreateEmpresa} className="space-y-4">
                    <FuturisticInput label="Nombre Empresa" id="emp-nom" value={newEmpresa.nombre} onChange={e => setNewEmpresa({...newEmpresa, nombre: e.target.value})} required />
                    <FuturisticInput label="Usuario Acceso" id="emp-usr" value={newEmpresa.usuario} onChange={e => setNewEmpresa({...newEmpresa, usuario: e.target.value})} required />
                    <FuturisticInput label="Contraseña" id="emp-pwd" value={newEmpresa.password} onChange={e => setNewEmpresa({...newEmpresa, password: e.target.value})} required />
                    <FuturisticInput label="Zonas (ej: 1,8,9)" id="emp-zon" value={newEmpresa.zonas} onChange={e => setNewEmpresa({...newEmpresa, zonas: e.target.value})} required />
                    <div className="flex gap-2">
                        <FuturisticButton type="submit">Guardar</FuturisticButton>
                        <button type="button" onClick={() => setIsCreating(false)} className="w-full bg-slate-700 rounded-lg font-bold">Cancelar</button>
                    </div>
                </form>
             </GlassCard>
          )}

          <div className="grid gap-3">
             {empresas.map(emp => (
                <div key={emp.id} className="bg-slate-900/80 p-4 rounded-lg border border-slate-700 flex justify-between items-center">
                    <div>
                        <p className="font-bold text-white">{emp.nombre}</p>
                        <p className="text-xs text-slate-400">User: {emp.usuario} | Zonas: {emp.zonas_autorizadas.join(', ')}</p>
                    </div>
                    <button 
                       onClick={() => toggleStatus(emp.id, emp.estado)}
                       className={`text-xs px-2 py-1 rounded font-bold ${emp.estado === 'activo' ? 'bg-emerald-900 text-emerald-400' : 'bg-red-900 text-red-400'}`}
                    >
                        {emp.estado.toUpperCase()}
                    </button>
                </div>
             ))}
          </div>
        </div>
      )}

      {activeTab === 'reportes' && (
         <div className="space-y-3">
            <h3 className="text-slate-400 text-sm mb-2">Reportes de Alta Prioridad</h3>
            {reportes.map(rep => (
                <GlassCard key={rep.id} className="!p-4 border-l-4 border-red-500">
                    <div className="flex justify-between">
                        <span className="font-bold text-red-400 uppercase">{rep.tipo}</span>
                        <span className="text-xs text-slate-500">{new Date(rep.created_at).toLocaleDateString()}</span>
                    </div>
                    <p className="text-sm text-white mt-1">{rep.descripcion}</p>
                    <div className="mt-2 flex justify-between items-end">
                         <span className="text-xs bg-slate-800 px-2 py-1 rounded text-slate-300">📍 {rep.ubicacion_texto}</span>
                         <span className="text-xs text-slate-500">Empresa ID: ...{rep.empresa_id.slice(-4)}</span>
                    </div>
                </GlassCard>
            ))}
         </div>
      )}

      {activeTab === 'stats' && (
         <div className="grid grid-cols-2 gap-4">
             <GlassCard className="text-center">
                 <p className="text-4xl font-bold text-sky-500">{stats.empresas}</p>
                 <p className="text-xs text-slate-400">Empresas Aliadas</p>
             </GlassCard>
             <GlassCard className="text-center">
                 <p className="text-4xl font-bold text-red-500">{stats.reportes}</p>
                 <p className="text-xs text-slate-400">Alertas Totales</p>
             </GlassCard>
             <GlassCard className="col-span-2 bg-gradient-to-r from-slate-900 to-sky-900/20">
                 <h3 className="text-lg font-bold text-white">Nivel de Riesgo Nacional</h3>
                 <p className="text-3xl font-extrabold text-yellow-400 mt-2">{stats.nivelRiesgo}</p>
                 <p className="text-xs text-slate-400 mt-1">Calculado por IA basado en reportes</p>
             </GlassCard>
         </div>
      )}
    </div>
  );
};

export default AdminDashboard;
