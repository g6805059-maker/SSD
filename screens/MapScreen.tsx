import React, { useState } from 'react';
import { User } from '../types';
import GlassCard from '../components/GlassCard';

interface MapScreenProps {
  user: User;
}

const MapScreen: React.FC<MapScreenProps> = ({ user }) => {
  const [selectedMarker, setSelectedMarker] = useState<any>(null);

  // Mock markers
  const markers = [
    { id: 1, x: 30, y: 40, type: 'danger', title: 'Robo Reportado', desc: 'Asalto a mano armada hace 20 min' },
    { id: 2, x: 60, y: 25, type: 'warning', title: 'Actividad Sospechosa', desc: 'Grupo de personas consumiendo sustancias' },
    { id: 3, x: 50, y: 60, type: 'safe', title: 'Patrullaje Activo', desc: 'Unidad Policial en la zona' },
    { id: 4, x: 80, y: 70, type: 'danger', title: 'Zona Roja', desc: 'Alta incidencia delictiva' },
  ];

  return (
    <div className="h-full w-full relative bg-slate-900 overflow-hidden">
      {/* Search Bar Overlay */}
      <div className="absolute top-4 left-4 right-4 z-20">
        <div className="bg-slate-900/80 backdrop-blur-md border border-slate-700 rounded-full flex items-center px-4 py-3 shadow-lg">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-slate-400 mr-2">
                <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
            </svg>
            <input 
                type="text" 
                placeholder="Buscar zona o calle..." 
                className="bg-transparent text-white w-full focus:outline-none placeholder-slate-500 text-sm"
            />
        </div>
      </div>

      {/* Map Placeholder */}
      <div className="w-full h-full relative" onClick={() => setSelectedMarker(null)}>
        {/* Abstract Map Background */}
        <div className="absolute inset-0 bg-[url('https://picsum.photos/800/800?grayscale')] bg-cover bg-center opacity-40 mix-blend-luminosity"></div>
        <div className="absolute inset-0 bg-gradient-to-tr from-slate-900 via-transparent to-slate-900 opacity-80"></div>
        
        {/* Grid Overlay for "Future" look */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(14,165,233,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(14,165,233,0.1)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>

        {/* Markers */}
        {markers.map(m => (
            <button
                key={m.id}
                onClick={(e) => { e.stopPropagation(); setSelectedMarker(m); }}
                className={`absolute w-8 h-8 -ml-4 -mt-4 rounded-full flex items-center justify-center transition-transform hover:scale-125 focus:outline-none animate-pulse`}
                style={{ top: `${m.y}%`, left: `${m.x}%` }}
            >
                <div className={`w-full h-full rounded-full opacity-75 ${
                    m.type === 'danger' ? 'bg-red-500 shadow-[0_0_15px_rgba(239,68,68,0.7)]' : 
                    m.type === 'warning' ? 'bg-yellow-500 shadow-[0_0_15px_rgba(234,179,8,0.7)]' : 
                    'bg-sky-500 shadow-[0_0_15px_rgba(14,165,233,0.7)]'
                }`}></div>
                <div className={`absolute w-3 h-3 rounded-full bg-white`}></div>
            </button>
        ))}

        {/* User Location */}
        <div className="absolute top-[50%] left-[50%] w-4 h-4 bg-sky-400 rounded-full border-2 border-white shadow-[0_0_20px_rgba(56,189,248,1)] z-10 animate-ping"></div>
        <div className="absolute top-[50%] left-[50%] w-4 h-4 bg-sky-400 rounded-full border-2 border-white z-10"></div>
      </div>

      {/* Marker Detail Overlay */}
      {selectedMarker && (
        <div className="absolute bottom-20 left-4 right-4 z-30 animate-fade-in">
            <GlassCard className="!p-4 border-l-4" style={{ borderColor: selectedMarker.type === 'danger' ? '#ef4444' : selectedMarker.type === 'warning' ? '#eab308' : '#0ea5e9' }}>
                <div className="flex justify-between items-start">
                    <div>
                        <h3 className="font-bold text-lg text-white">{selectedMarker.title}</h3>
                        <p className="text-slate-300 text-sm mt-1">{selectedMarker.desc}</p>
                    </div>
                    <button onClick={() => setSelectedMarker(null)} className="text-slate-500 hover:text-white">✕</button>
                </div>
                <div className="mt-3 flex gap-2">
                    <button className="flex-1 bg-slate-700 hover:bg-slate-600 text-white py-2 rounded text-xs font-bold">Ver Detalles</button>
                    <button className="flex-1 bg-sky-600 hover:bg-sky-500 text-white py-2 rounded text-xs font-bold">Cómo llegar</button>
                </div>
            </GlassCard>
        </div>
      )}

      {/* Stats Overlay */}
      <div className="absolute top-20 right-4 space-y-2 z-20">
        <div className="bg-black/50 backdrop-blur border border-slate-700 rounded px-3 py-1 text-xs text-red-400 font-mono">
            Riesgo: MEDIO
        </div>
        <div className="bg-black/50 backdrop-blur border border-slate-700 rounded px-3 py-1 text-xs text-sky-400 font-mono">
            Temp: 28°C
        </div>
      </div>
    </div>
  );
};

export default MapScreen;