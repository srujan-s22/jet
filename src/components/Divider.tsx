import React from 'react';

interface DividerProps {
  variant?: 'standard' | 'thick' | 'graduated' | 'academic';
  label?: string;
  className?: string;
}

export const Divider: React.FC<DividerProps> = ({
  variant = 'standard',
  label,
  className = '',
}) => {
  if (label) {
    return (
      <div className={`flex items-center my-6 ${className}`}>
        <div className="flex-grow border-t border-brand-navy-200"></div>
        <span className="px-3 font-serif italic text-xs text-brand-navy-500 uppercase tracking-widest">{label}</span>
        <div className="flex-grow border-t border-brand-navy-200"></div>
      </div>
    );
  }

  const variants = {
    standard: 'border-t border-brand-navy-200/80',
    thick: 'border-t-2 border-brand-navy-800/10',
    graduated: 'h-px bg-gradient-to-r from-transparent via-brand-navy-300 to-transparent border-0',
    academic: 'flex items-center justify-center my-8 gap-4',
  };

  if (variant === 'academic') {
    return (
      <div className={`flex items-center justify-center my-8 gap-4 ${className}`}>
        <div className="w-16 h-px bg-gradient-to-r from-transparent to-brand-navy-200"></div>
        <div className="w-1.5 h-1.5 rotate-45 border border-brand-navy-400 bg-brand-navy-100"></div>
        <div className="w-16 h-px bg-gradient-to-l from-transparent to-brand-navy-200"></div>
      </div>
    );
  }

  return <hr className={`${variants[variant]} my-6 ${className}`} />;
};
