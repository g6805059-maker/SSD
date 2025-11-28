import React from 'react';

interface FuturisticInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  Icon?: React.ElementType;
}

const FuturisticInput: React.FC<FuturisticInputProps> = ({ label, Icon, id, className = '', ...props }) => {
  return (
    <div className={`relative w-full ${className}`}>
      <label htmlFor={id} className="text-slate-400 text-sm font-medium absolute -top-2.5 left-4 bg-slate-900 px-1 z-10">
        {label}
      </label>
      <div className="flex items-center">
        {Icon && <Icon className="absolute left-4 h-6 w-6 text-slate-500" />}
        <input
          id={id}
          className={`w-full bg-slate-900/50 border-2 border-slate-700 rounded-lg py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500/50 focus:border-sky-500 transition-colors duration-300 ${Icon ? 'pl-12' : 'pl-4'} pr-4`}
          {...props}
        />
      </div>
    </div>
  );
};

export default FuturisticInput;