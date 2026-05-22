import React from 'react';

interface CardProps {
  children: React.ReactNode;
  variant?: 'standard' | 'featured' | 'accented';
  className?: string;
}

export const Card: React.FC<CardProps> = ({
  children,
  variant = 'standard',
  className = '',
}) => {
  const baseStyle = 'bg-white rounded-lg border text-brand-navy-800 transition-all duration-200 overflow-hidden';
  
  const variants = {
    standard: 'border-brand-navy-200 shadow-[0_1px_3px_rgba(15,23,42,0.05)] hover:shadow-[0_4px_12px_rgba(15,23,42,0.04)]',
    featured: 'border-brand-navy-200 border-l-4 border-l-brand-navy-900 shadow-[0_2px_4px_rgba(15,23,42,0.06)]',
    accented: 'border-brand-navy-200/60 bg-brand-navy-50/50 shadow-none',
  };

  return (
    <div className={`${baseStyle} ${variants[variant]} ${className}`}>
      {children}
    </div>
  );
};

export const CardHeader: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = '',
}) => {
  return (
    <div className={`px-5 py-4 border-b border-brand-navy-100 font-serif font-medium text-lg text-brand-navy-900 flex items-center justify-between ${className}`}>
      {children}
    </div>
  );
};

export const CardBody: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = '',
}) => {
  return (
    <div className={`p-5 font-sans text-sm md:text-base leading-relaxed text-brand-navy-700 ${className}`}>
      {children}
    </div>
  );
};

export const CardFooter: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = '',
}) => {
  return (
    <div className={`px-5 py-3.5 bg-brand-navy-50/40 border-t border-brand-navy-100/60 font-sans text-xs md:text-sm text-brand-navy-600 flex items-center justify-between ${className}`}>
      {children}
    </div>
  );
};
