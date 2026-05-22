import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'text' | 'accent' | 'outline-accent';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  disabled,
  ...props
}) => {
  const baseStyle = 'inline-flex items-center justify-center font-sans font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-academic-accent focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none';
  
  const variants = {
    primary: 'bg-brand-navy-900 text-white hover:bg-brand-navy-800 active:bg-brand-navy-950 shadow-sm border border-brand-navy-900',
    secondary: 'bg-brand-navy-100 text-brand-navy-900 hover:bg-brand-navy-200 active:bg-brand-navy-100 border border-brand-navy-100',
    outline: 'bg-transparent text-brand-navy-900 border border-brand-navy-300 hover:bg-brand-navy-50 active:bg-brand-navy-100',
    text: 'bg-transparent text-brand-navy-700 hover:text-brand-navy-900 hover:bg-brand-navy-100/50 p-0',
    accent: 'bg-academic-accent text-white hover:bg-academic-accent-hover active:bg-sky-850 shadow-sm border border-academic-accent',
    'outline-accent': 'bg-transparent text-academic-accent border border-academic-accent hover:bg-academic-accent/5 active:bg-academic-accent/10',
  };

  const sizes = {
    sm: 'text-xs px-3 py-1.5 gap-1.5',
    md: 'text-sm px-4 py-2 gap-2',
    lg: 'text-base px-6 py-2.5 gap-2.5',
  };

  const variantClass = variants[variant];
  const sizeClass = sizes[size];

  return (
    <button
      className={`${baseStyle} ${variantClass} ${sizeClass} ${className}`}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};
