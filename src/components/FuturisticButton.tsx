import React from 'react';

interface FuturisticButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: 'primary' | 'secondary';
  size?: 'default' | 'small';
}

const FuturisticButton: React.FC<FuturisticButtonProps> = ({ children, onClick, className = '', variant = 'primary', size = 'default' }) => {
  const baseClasses = "relative inline-flex items-center justify-center overflow-hidden font-bold tracking-wider uppercase transition-all duration-500 ease-in-out rounded-lg group font-orbitron transform hover:scale-105";
  
  const sizeClasses = size === 'small'
    ? 'px-5 py-2.5 text-sm'
    : 'px-8 py-3';

  const primaryClasses = "text-white border-0 hover:shadow-lg hover:shadow-cyan-400/50";
  const secondaryClasses = "text-slate-900 dark:text-white border-2 border-sky-500 hover:shadow-lg hover:shadow-sky-500/50 group-hover:text-white";
  const variantClasses = variant === 'primary' ? primaryClasses : secondaryClasses;

  return (
    <button onClick={onClick} className={`${baseClasses} ${sizeClasses} ${variantClasses} ${className}`}>
        <span className={`absolute inset-0 w-full h-full bg-gradient-to-r from-cyan-500 via-sky-500 to-cyan-500 bg-[length:200%_200%] transition-all duration-500 ease-out group-hover:bg-right-center 
            ${variant === 'primary' ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
        </span>
        <span className={`relative ${variant === 'secondary' ? 'group-hover:text-white' : ''}`}>{children}</span>
    </button>
  );
};

export default FuturisticButton;