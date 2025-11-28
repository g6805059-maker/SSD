import React from 'react';
import GlassCard from '../components/GlassCard';

const HistoryScreen: React.FC = () => {
  const history = [
    { id: 1, type: 'Denuncia', date: '2023-10-25', status: 'resuelto', desc: 'Robo de autopartes' },
    { id: 2, type: 'Emergencia', date: '2023-10-20', status: 'en_proceso', desc: 'Accidente de tránsito' },
    { id: 3, type: 'Reporte', date: '2023-09-15', status: 'pendiente', desc: 'Luminaria pública dañada' },
  ];

  return (
    <div className="p-4 space-y-6 pb-24">
        <header>
            <h1 className="text-3xl font-extrabold text-white">HISTORIAL</h1>
            <p className="text-slate-400">Tus reportes y notificaciones</p>
        </header>

        <div className="space-y-4">
            {history.map(item => (
                <GlassCard key={item.id} className="!p-4">
                    <div className="flex justify-between items-start mb-2">
                        <div>
                            <h3 className="font-bold text-white">{item.type}</h3>
                            <p className="text-xs text-slate-400">{item.date}</p>
                        </div>
                        <span className={`text-[10px] uppercase font-bold px-2 py-1 rounded-full ${
                            item.status === 'resuelto' ? 'bg-emerald-500/20 text-emerald-400' :
                            item.status === 'en_proceso' ? 'bg-sky-500/20 text-sky-400' :
                            'bg-yellow-500/20 text-yellow-400'
                        }`}>
                            {item.status.replace('_', ' ')}
                        </span>
                    </div>
                    <p className="text-sm text-slate-300">{item.desc}</p>
                </GlassCard>
            ))}
        </div>
    </div>
  );
};

export default HistoryScreen;