import React from 'react';

interface FuturisticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'danger' | 'secondary';
  loading?: boolean;
}

const FuturisticButton: React.FC<FuturisticButtonProps> = ({ children, className = '', variant = 'primary', loading = false, ...props }) => {
  const baseClasses = 'w-full text-lg font-bold py-3 px-6 rounded-lg transition-all duration-300 transform active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-950 flex items-center justify-center relative';

  const variantClasses = {
    primary: 'bg-sky-600 text-white hover:bg-sky-500 shadow-lg shadow-sky-900/50 focus:ring-sky-500 disabled:bg-sky-800/50 disabled:shadow-none disabled:cursor-wait',
    danger: 'bg-red-600 text-white hover:bg-red-500 shadow-lg shadow-red-900/50 focus:ring-red-600 disabled:bg-red-800/50 disabled:shadow-none disabled:cursor-wait',
    secondary: 'bg-slate-700/80 text-slate-100 hover:bg-slate-600/80 border border-slate-600 focus:ring-slate-500 disabled:bg-slate-800/50 disabled:text-slate-400 disabled:border-slate-700 disabled:cursor-wait'
  };

  return (
    <button className={`${baseClasses} ${variantClasses[variant]} ${className}`} disabled={loading || props.disabled} {...props}>
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center">
          <svg className="animate-spin h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
        </div>
      )}
      <span className={loading ? 'opacity-0' : 'opacity-100'}>{children}</span>
    </button>
  );
};

export default FuturisticButton;