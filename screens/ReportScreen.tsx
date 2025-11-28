import React, { useState } from 'react';
import GlassCard from '../components/GlassCard';
import FuturisticButton from '../components/FuturisticButton';
import { analyzeReportText } from '../services/geminiService';

const ReportScreen: React.FC = () => {
  const [description, setDescription] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<{ severity: string; category: string; summary: string } | null>(null);

  const handleAnalyze = async () => {
    if (!description.trim()) return;
    setAnalyzing(true);
    const result = await analyzeReportText(description);
    setAnalysis(result);
    setAnalyzing(false);
  };

  const handleSubmit = () => {
    alert("Reporte enviado a las autoridades.");
    setDescription('');
    setAnalysis(null);
  };

  return (
    <div className="p-4 space-y-6 pb-24">
        <header>
            <h1 className="text-3xl font-extrabold text-white">NUEVO REPORTE</h1>
            <p className="text-slate-400">Describe el incidente con detalle</p>
        </header>

        <GlassCard>
            <label className="block text-sm font-bold text-sky-400 mb-2">Descripción del Hecho</label>
            <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Ej: Hay dos personas sospechosas intentando abrir un vehículo en la calle 9..."
                className="w-full h-32 bg-slate-900/50 border border-slate-700 rounded-lg p-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 resize-none"
            />
            
            <div className="mt-4 flex gap-3">
                <button className="flex-1 bg-slate-700 hover:bg-slate-600 text-white py-2 rounded-lg text-sm font-semibold transition">
                    📷 Foto
                </button>
                <button className="flex-1 bg-slate-700 hover:bg-slate-600 text-white py-2 rounded-lg text-sm font-semibold transition">
                    🎥 Video
                </button>
                <button className="flex-1 bg-slate-700 hover:bg-slate-600 text-white py-2 rounded-lg text-sm font-semibold transition">
                    📍 Ubicación
                </button>
            </div>
        </GlassCard>

        <FuturisticButton onClick={handleAnalyze} loading={analyzing} disabled={!description || analyzing} variant="secondary">
            🤖 Analizar con IA
        </FuturisticButton>

        {analysis && (
            <div className="animate-fade-in">
                <GlassCard className={`border-l-4 ${
                    analysis.severity === 'critica' ? 'border-l-red-600 bg-red-900/20' :
                    analysis.severity === 'alta' ? 'border-l-orange-500 bg-orange-900/20' :
                    'border-l-sky-500 bg-sky-900/20'
                }`}>
                    <h3 className="text-lg font-bold text-white mb-2">Análisis Preliminar</h3>
                    <div className="grid grid-cols-2 gap-4 mb-3">
                        <div>
                            <p className="text-xs text-slate-400">Categoría</p>
                            <p className="font-semibold text-white">{analysis.category}</p>
                        </div>
                        <div>
                            <p className="text-xs text-slate-400">Severidad</p>
                            <p className={`font-semibold uppercase ${
                                analysis.severity === 'critica' ? 'text-red-400' : 'text-sky-400'
                            }`}>{analysis.severity}</p>
                        </div>
                    </div>
                    <div>
                        <p className="text-xs text-slate-400">Resumen</p>
                        <p className="text-sm text-slate-200 italic">"{analysis.summary}"</p>
                    </div>
                </GlassCard>
            </div>
        )}

        <FuturisticButton onClick={handleSubmit} disabled={!description}>
            ENVIAR REPORTE
        </FuturisticButton>
    </div>
  );
};

export default ReportScreen;