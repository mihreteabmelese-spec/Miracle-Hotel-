import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export function Button({ 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  children, 
  ...props 
}: ButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center font-medium transition-all duration-300 ease-out cursor-pointer active:scale-[0.97] focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500/80';
  
  const variants = {
    primary: 'bg-gradient-to-r from-[#D4AF37] via-[#E2C258] to-[#C29F2F] text-[#1C1410] font-semibold hover:shadow-[0_0_25px_rgba(212,175,55,0.45)] hover:brightness-105 hover:-translate-y-0.5 border border-gold-400/30',
    secondary: 'bg-gradient-to-br from-[#2D1F17] to-[#1C130E] text-[#FDFBF7] border border-gold-500/30 hover:border-gold-500/60 hover:shadow-[0_4px_20px_rgba(212,175,55,0.2)] hover:-translate-y-0.5 font-medium',
    outline: 'border border-amber-800/40 dark:border-gold-400/60 text-[#8C6D15] dark:text-gold-400 bg-gold-500/10 hover:bg-gradient-to-r hover:from-gold-500 hover:to-amber-500 hover:text-[#1C1410] font-semibold hover:shadow-[0_0_20px_rgba(212,175,55,0.35)] hover:-translate-y-0.5',
    ghost: 'text-[#1C1410] dark:text-[#FDFBF7] hover:text-[#8C6D15] dark:hover:text-gold-400 hover:bg-gold-500/10',
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm rounded-full',
    md: 'px-6 py-3 text-base rounded-full',
    lg: 'px-8 py-4 text-lg rounded-full',
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
