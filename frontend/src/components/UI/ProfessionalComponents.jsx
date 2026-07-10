import React from 'react';
import { motion } from 'framer-motion';

export const Button = ({ children, variant = 'primary', size = 'md', className = '', ...props }) => {
  const baseStyles = 'inline-flex items-center justify-center font-semibold transition-all duration-300 rounded-xl focus:outline-none disabled:opacity-50 disabled:pointer-events-none active:scale-95 cursor-pointer';
  
  const variants = {
    primary: 'bg-brand-500 text-white shadow-md shadow-brand-500/20 hover:bg-brand-600 hover:shadow-lg hover:shadow-brand-600/30',
    secondary: 'bg-stone-100 text-stone-900 hover:bg-stone-200 border border-stone-200/40',
    outline: 'border border-stone-300 bg-transparent hover:bg-stone-50 text-stone-700 hover:border-brand-500 hover:text-brand-600',
    danger: 'bg-red-500 text-white shadow-md shadow-red-500/10 hover:bg-red-600 hover:shadow-lg',
    ghost: 'hover:bg-brand-50 hover:text-brand-700 text-stone-600'
  };

  const sizes = {
    sm: 'h-9 px-4 text-xs',
    md: 'h-11 px-6 text-sm',
    lg: 'h-13 px-8 text-base',
    icon: 'h-10 w-10 p-0'
  };

  return (
    <motion.button 
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.97 }}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export const Input = ({ label, error, className = '', ...props }) => (
  <div className="space-y-2 w-full text-left">
    {label && <label className="text-sm font-semibold text-stone-700 ml-1">{label}</label>}
    <input 
      className={`
        flex h-11 w-full rounded-xl border border-stone-200 bg-white/70 px-4 py-2 text-sm ring-offset-white 
        file:border-0 file:bg-transparent file:text-sm file:font-medium 
        placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-brand-500/25 focus:border-brand-500
        disabled:cursor-not-allowed disabled:opacity-50 transition-all font-medium
        ${error ? 'border-red-500 focus:ring-red-100' : ''}
        ${className}
      `}
      {...props}
    />
    {error && <p className="text-xs text-red-500 ml-1 mt-1 font-medium">{error}</p>}
  </div>
);

export const Card = ({ children, className = '', ...props }) => (
  <div 
    className={`bg-white rounded-2xl border border-stone-200/60 shadow-sm overflow-hidden transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 ${className}`}
    {...props}
  >
    {children}
  </div>
);

export const Badge = ({ children, variant = 'primary', className = '' }) => {
  const variants = {
    primary: 'bg-brand-50 text-brand-600 border-brand-100',
    success: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    warning: 'bg-amber-50 text-amber-600 border-amber-100',
    danger: 'bg-red-50 text-red-600 border-red-100',
    slate: 'bg-stone-50 text-stone-600 border-stone-100',
  };

  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
};
