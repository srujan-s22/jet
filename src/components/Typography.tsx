import React from 'react';

interface TextProps {
  children: React.ReactNode;
  className?: string;
}

export const Heading1: React.FC<TextProps> = ({ children, className = '' }) => {
  return (
    <h1 className={`font-serif text-3xl md:text-4xl lg:text-5xl font-medium text-brand-navy-950 leading-tight ${className}`}>
      {children}
    </h1>
  );
};

export const Heading2: React.FC<TextProps> = ({ children, className = '' }) => {
  return (
    <h2 className={`font-serif text-2xl md:text-3xl font-medium text-brand-navy-900 border-b border-brand-navy-100 pb-2 ${className}`}>
      {children}
    </h2>
  );
};

export const Heading3: React.FC<TextProps> = ({ children, className = '' }) => {
  return (
    <h3 className={`font-serif text-xl md:text-2xl font-medium text-brand-navy-800 ${className}`}>
      {children}
    </h3>
  );
};

export const Heading4: React.FC<TextProps> = ({ children, className = '' }) => {
  return (
    <h4 className={`font-serif text-lg font-medium text-brand-navy-900 border-b border-brand-navy-100/80 pb-1 ${className}`}>
      {children}
    </h4>
  );
};

export const Heading5: React.FC<TextProps> = ({ children, className = '' }) => {
  return (
    <h5 className={`font-serif text-base font-semibold text-brand-navy-850 ${className}`}>
      {children}
    </h5>
  );
};

export const Subheading: React.FC<TextProps> = ({ children, className = '' }) => {
  return (
    <div className={`font-sans text-xs md:text-sm font-semibold text-brand-navy-600 uppercase tracking-widest ${className}`}>
      {children}
    </div>
  );
};

export const BodyText: React.FC<TextProps> = ({ children, className = '' }) => {
  return (
    <p className={`font-sans text-base leading-relaxed text-brand-navy-700 ${className}`}>
      {children}
    </p>
  );
};

export const Caption: React.FC<TextProps> = ({ children, className = '' }) => {
  return (
    <span className={`font-sans text-xs md:text-sm text-brand-navy-600 leading-normal ${className}`}>
      {children}
    </span>
  );
};

export const EquationText: React.FC<TextProps> = ({ children, className = '' }) => {
  return (
    <div className={`font-mono text-sm md:text-base text-brand-navy-900 bg-brand-navy-100/50 px-4 py-3 rounded-lg border border-brand-navy-100 my-4 flex items-center justify-center overflow-x-auto ${className}`}>
      {children}
    </div>
  );
};
