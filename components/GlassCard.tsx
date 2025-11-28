import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

const GlassCard: React.FC<GlassCardProps> = ({ children, className = '', onClick }) => {
  return (
    <div 
        onClick={onClick}
        className={`bg-slate-800/40 backdrop-blur-md border border-slate-600/50 rounded-2xl p-6 shadow-2xl shadow-black/30 ${className}`}
    >
      {children}
    </div>
  );
};

export default GlassCard;