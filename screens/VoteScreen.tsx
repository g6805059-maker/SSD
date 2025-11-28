import React, { useState } from 'react';
import GlassCard from '../components/GlassCard';
import { Poll } from '../types';

const VoteScreen: React.FC = () => {
  const [polls, setPolls] = useState<Poll[]>([
    {
        id: '1',
        question: '¿Cómo califica la seguridad en su barrio esta semana?',
        options: [
            { id: 'a', label: 'Excelente', votes: 120 },
            { id: 'b', label: 'Regular', votes: 45 },
            { id: 'c', label: 'Mala', votes: 12 }
        ]
    },
    {
        id: '2',
        question: '¿Qué área requiere más patrullaje?',
        options: [
            { id: 'a', label: 'Parque Central', votes: 89 },
            { id: 'b', label: 'Zona Comercial', votes: 230 },
            { id: 'c', label: 'Escuelas', votes: 150 }
        ]
    }
  ]);

  const handleVote = (pollId: string, optionId: string) => {
    setPolls(polls.map(p => {
        if (p.id === pollId && !p.userVoted) {
            return {
                ...p,
                userVoted: optionId,
                options: p.options.map(o => o.id === optionId ? { ...o, votes: o.votes + 1 } : o)
            };
        }
        return p;
    }));
  };

  return (
    <div className="p-4 space-y-6 pb-24">
        <header>
            <h1 className="text-3xl font-extrabold text-white">EVALUACIÓN</h1>
            <p className="text-slate-400">Participación Ciudadana</p>
        </header>

        <div className="space-y-6">
            {polls.map(poll => (
                <GlassCard key={poll.id}>
                    <h3 className="text-lg font-bold text-white mb-4">{poll.question}</h3>
                    <div className="space-y-3">
                        {poll.options.map(opt => {
                            const totalVotes = poll.options.reduce((acc, curr) => acc + curr.votes, 0);
                            const percent = Math.round((opt.votes / totalVotes) * 100) || 0;
                            const isSelected = poll.userVoted === opt.id;

                            return (
                                <button
                                    key={opt.id}
                                    onClick={() => handleVote(poll.id, opt.id)}
                                    disabled={!!poll.userVoted}
                                    className={`w-full relative h-12 rounded-lg overflow-hidden border transition-all ${
                                        isSelected ? 'border-sky-500' : 'border-slate-700 hover:border-slate-500'
                                    }`}
                                >
                                    {/* Progress Bar Background */}
                                    <div 
                                        className={`absolute top-0 left-0 bottom-0 bg-slate-700/50 transition-all duration-1000 ${isSelected ? 'bg-sky-600/30' : ''}`} 
                                        style={{ width: `${percent}%` }}
                                    ></div>
                                    
                                    {/* Content */}
                                    <div className="absolute inset-0 flex items-center justify-between px-4 z-10">
                                        <span className={`text-sm font-medium ${isSelected ? 'text-sky-400' : 'text-slate-200'}`}>
                                            {opt.label}
                                        </span>
                                        <span className="text-xs text-slate-400 font-mono">
                                            {percent}%
                                        </span>
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                    {poll.userVoted && (
                        <p className="text-center text-xs text-sky-400 mt-4 animate-pulse">
                            ¡Gracias por su voto!
                        </p>
                    )}
                </GlassCard>
            ))}
        </div>
    </div>
  );
};

export default VoteScreen;