
import React, { useState, useEffect } from 'react';
import GlassCard from '../components/GlassCard';
import FuturisticButton from '../components/FuturisticButton';
import FuturisticInput from '../components/FuturisticInput';
import { EmpresaEntity, ReporteEmpresarial } from '../types';
import { createReporteEmpresarial, getEmpresaReports } from '../services/corporateService';

interface EmpresaDashboardProps {
  empresa: EmpresaEntity;
  onLogout: () => void;
  showToast: (msg: string, type: 'success' | 'error') => void;
}

const EmpresaDashboard: React.FC<EmpresaDashboardProps> = ({ empresa, onLogout, showToast }) => {
  const [activeTab, setActiveTab] = useState<'mapa' | 'reportar' | 'historial'>('mapa');
  const [reportes, setReportes] = useState<ReporteEmpresarial[]>([]);
  
  // New Report State
  const [nuevoReporte, setNuevoReporte] = useState({ tipo: 'Robo', descripcion: '', ubicacion: '', is_internal: false });
  const [loading, setLoading] = useState(false);

  const loadReports = async () => {
    try {
      const data = await getEmpresaReports(empresa.id);
      setReportes(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadReports();
  }, []);

  const handleReportar = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await createReporteEmpresarial({
        empresa_id: empresa.id,
        tipo: nuevoReporte.tipo,
        descripcion: nuevoReporte.descripcion,
        ubicacion_texto: nuevoReporte.ubicacion,
        prioridad: 'alta', // Always high priority for enterprise
        is_internal: nuevoReporte.is_internal
      });
      showToast('Reporte Prioritario Enviado', 'success');
      setNuevoReporte({ tipo: 'Robo', descripcion: '', ubicacion: '', is_internal: false });
      loadReports();
      setActiveTab('historial');
    } catch (error: any) {
      showToast('Error al enviar reporte', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-4 pb-20">
       <header className="flex justify-between items-center mb-6 bg-slate-900/80 p-4 rounded-xl border border-slate-800">
        <div>
           <h1 className="text-xl font-bold text-emerald-500">{empresa.nombre}</h1>
           <p className="text-xs text-slate-400">ZONAS AUTORIZADAS: {empresa.zonas_autorizadas.join(', ')}</p>
        </div>
        <button onClick={onLogout} className="text-xs bg-slate-800 px-3 py-1 rounded border border-slate-600 hover:text-white">
          Salir
        </button>
      </header>

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        <button onClick={() => setActiveTab('mapa')} className={`flex-1 py-2 rounded font-bold text-sm ${activeTab === 'mapa' ? 'bg-emerald-600' : 'bg-slate-800 text-slate-400'}`}>🗺️ Mapa Zonas</button>
        <button onClick={() => setActiveTab('reportar')} className={`flex-1 py-2 rounded font-bold text-sm ${activeTab === 'reportar' ? 'bg-emerald-600' : 'bg-slate-800 text-slate-400'}`}>🚨 Reportar</button>
        <button onClick={() => setActiveTab('historial')} className={`flex-1 py-2 rounded font-bold text-sm ${activeTab === 'historial' ? 'bg-emerald-600' : 'bg-slate-800 text-slate-400'}`}>📋 Historial</button>
      </div>

      {activeTab === 'mapa' && (
          <div className="space-y-4">
              <div className="h-64 bg-slate-800 rounded-xl flex items-center justify-center border border-slate-700 relative overflow-hidden group">
                  <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/city/800/400')] opacity-30 bg-cover bg-center grayscale group-hover:grayscale-0 transition duration-500"></div>
                  <div className="z-10 text-center">
                      <p className="text-2xl font-bold text-red-500 animate-pulse">ALERTA ZONA 8</p>
                      <p className="text-sm text-slate-300">Actividad delictiva detectada en las últimas 2h</p>
                  </div>
              </div>
              
              <div className="grid grid-cols-3 gap-2">
                  <div className="bg-slate-900 p-3 rounded text-center border border-slate-800">
                      <p className="text-xs text-slate-500">Riesgo Hoy</p>
                      <p className="text-lg font-bold text-red-500">ALTO</p>
                  </div>
                  <div className="bg-slate-900 p-3 rounded text-center border border-slate-800">
                      <p className="text-xs text-slate-500">Alertas</p>
                      <p className="text-lg font-bold text-white">12</p>
                  </div>
                  <div className="bg-slate-900 p-3 rounded text-center border border-slate-800">
                      <p className="text-xs text-slate-500">Tendencia</p>
                      <p className="text-lg font-bold text-yellow-500">↗ Subiendo</p>
                  </div>
              </div>
          </div>
      )}

      {activeTab === 'reportar' && (
          <GlassCard className="border-emerald-500/30">
              <h3 className="font-bold text-emerald-400 mb-4">Generar Reporte Prioritario</h3>
              <form onSubmit={handleReportar} className="space-y-4">
                  <div className="relative w-full">
                      <label className="text-slate-400 text-sm font-medium absolute -top-2.5 left-4 bg-slate-900 px-1 z-10">Tipo Incidente</label>
                      <select 
                        value={nuevoReporte.tipo} 
                        onChange={e => setNuevoReporte({...nuevoReporte, tipo: e.target.value})}
                        className="w-full bg-slate-900/50 border-2 border-slate-700 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-emerald-500"
                      >
                          <option value="Robo">Robo / Asalto</option>
                          <option value="Extorsión">Extorsión (Vacuna)</option>
                          <option value="Amenaza">Amenaza Directa</option>
                          <option value="Sospechoso">Vehículo/Persona Sospechosa</option>
                          <option value="Interno">Incidente Interno</option>
                      </select>
                  </div>

                  <FuturisticInput 
                    label="Ubicación Exacta" 
                    id="rep-ubi" 
                    value={nuevoReporte.ubicacion} 
                    onChange={e => setNuevoReporte({...nuevoReporte, ubicacion: e.target.value})} 
                    required 
                  />
                  
                  <div className="relative w-full">
                     <label className="text-slate-400 text-sm font-medium absolute -top-2.5 left-4 bg-slate-900 px-1 z-10">Descripción Detallada</label>
                     <textarea 
                        className="w-full bg-slate-900/50 border-2 border-slate-700 rounded-lg py-3 px-4 text-white h-24 focus:outline-none focus:border-emerald-500"
                        value={nuevoReporte.descripcion}
                        onChange={e => setNuevoReporte({...nuevoReporte, descripcion: e.target.value})}
                        required
                     />
                  </div>

                  <div className="flex items-center gap-2 p-3 bg-slate-800 rounded">
                      <input 
                        type="checkbox" 
                        id="internal" 
                        checked={nuevoReporte.is_internal} 
                        onChange={e => setNuevoReporte({...nuevoReporte, is_internal: e.target.checked})}
                        className="w-5 h-5 accent-emerald-500"
                      />
                      <label htmlFor="internal" className="text-sm text-slate-300">Es un incidente interno (Confidencial)</label>
                  </div>

                  <FuturisticButton type="submit" loading={loading} className="!bg-emerald-600 hover:!bg-emerald-500">ENVIAR ALERTA ROJA</FuturisticButton>
              </form>
          </GlassCard>
      )}

      {activeTab === 'historial' && (
          <div className="space-y-3">
              {reportes.length === 0 && <p className="text-center text-slate-500">Sin reportes generados.</p>}
              {reportes.map(rep => (
                  <GlassCard key={rep.id} className="!p-4 border-l-4 border-emerald-500">
                      <div className="flex justify-between items-start">
                          <div>
                              <p className="font-bold text-white">{rep.tipo} {rep.is_internal && <span className="text-xs bg-slate-700 px-1 rounded ml-1">INTERNO</span>}</p>
                              <p className="text-sm text-slate-300 mt-1">{rep.descripcion}</p>
                              <p className="text-xs text-emerald-500 mt-2">📍 {rep.ubicacion_texto}</p>
                          </div>
                          <div className="text-right">
                              <span className="text-xs bg-red-900 text-red-300 px-2 py-1 rounded">ALTA PRIORIDAD</span>
                              <p className="text-[10px] text-slate-500 mt-1">{new Date(rep.created_at).toLocaleDateString()}</p>
                          </div>
                      </div>
                  </GlassCard>
              ))}
          </div>
      )}
    </div>
  );
};

export default EmpresaDashboard;
