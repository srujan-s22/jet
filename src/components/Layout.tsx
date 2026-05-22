import React, { useState } from 'react';
import { Menu, X, BookOpen, Calculator, FileText, Image as ImageIcon, Home as HomeIcon } from 'lucide-react';
import { Caption, Heading2, Subheading } from './Typography';

interface LayoutProps {
  children: React.ReactNode;
  activePage: string;
  onNavigate: (page: string) => void;
}

export const Layout: React.FC<LayoutProps> = ({
  children,
  activePage,
  onNavigate,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigationItems = [
    { id: 'home', label: 'Home', icon: HomeIcon },
    { id: 'theory', label: 'Theory', icon: BookOpen },
    { id: 'diagrams', label: 'Diagrams', icon: ImageIcon },
    { id: 'calculator', label: 'Calculator', icon: Calculator },
    { id: 'solved-examples', label: 'Solved Examples', icon: FileText },
  ];

  const handleNavClick = (pageId: string) => {
    onNavigate(pageId);
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-brand-navy-50">
      {/* Navbar Header */}
      <header className="sticky top-0 z-50 w-full border-b border-brand-navy-200/60 bg-white/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Logo / Brand Title */}
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => handleNavClick('home')}>
              <div className="w-9 h-9 rounded bg-brand-navy-900 flex items-center justify-center text-white border border-brand-navy-950 font-serif font-bold text-lg select-none">
                J
              </div>
              <div className="flex flex-col">
                <span className="font-serif font-medium text-base text-brand-navy-950 tracking-tight leading-tight">
                  Impact of Jet on Vanes
                </span>
                <span className="font-sans text-[10px] font-semibold text-brand-navy-500 uppercase tracking-widest leading-none mt-0.5">
                  Fluid Mechanics Laboratory
                </span>
              </div>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-1">
              {navigationItems.map((item) => {
                const Icon = item.icon;
                const isActive = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`flex items-center gap-1.5 px-3 py-2 text-sm font-sans font-medium rounded transition-colors duration-150 ${
                      isActive
                        ? 'text-academic-accent bg-brand-navy-100/50'
                        : 'text-brand-navy-600 hover:text-brand-navy-900 hover:bg-brand-navy-100/30'
                    }`}
                  >
                    <Icon className="w-4 h-4 opacity-80" />
                    {item.label}
                  </button>
                );
              })}
            </nav>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-1.5 rounded text-brand-navy-600 hover:text-brand-navy-900 hover:bg-brand-navy-100/50 transition-colors"
                aria-label="Toggle menu"
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-navigation-drawer"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer menu */}
      <div 
        className={`md:hidden fixed inset-0 z-40 bg-brand-navy-950/20 backdrop-blur-sm transition-opacity duration-355 ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setMobileMenuOpen(false)}
      >
        <div 
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Menu"
          className={`fixed top-16 right-0 bottom-0 w-64 bg-white border-l border-brand-navy-200/80 p-5 space-y-4 shadow-xl flex flex-col transition-transform duration-300 ease-in-out ${
            mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="space-y-1">
            <span className="font-sans text-[10px] font-bold text-brand-navy-400 uppercase tracking-wider block">Lab Navigation</span>
            <div className="h-px bg-brand-navy-100 w-full"></div>
          </div>
          
          <nav className="flex flex-col gap-1 flex-grow">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center gap-3 px-3 py-2.5 text-sm font-sans font-medium rounded-lg text-left transition-colors ${
                    isActive
                      ? 'text-academic-accent bg-brand-navy-100/60'
                      : 'text-brand-navy-700 hover:text-brand-navy-900 hover:bg-brand-navy-100/30'
                  }`}
                >
                  <Icon className="w-4.5 h-4.5 opacity-70" />
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="border-t border-brand-navy-100 pt-3">
            <Caption className="text-brand-navy-400 text-center block text-[10px]">
              Fluid Dynamics v1.0.0
            </Caption>
          </div>
        </div>
      </div>

      {/* Main Container */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="fade-in">
          {children}
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-brand-navy-200/60 bg-white/70 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            <div className="space-y-2">
              <span className="font-serif font-medium text-base text-brand-navy-900 block">
                Impact of Jet on Vanes
              </span>
              <p className="font-sans text-xs text-brand-navy-500 max-w-xs leading-relaxed">
                An interactive engineering platform designed for undergraduate fluid mechanics, lab visualization, and automated momentum calculations.
              </p>
            </div>
            
            <div className="space-y-2">
              <span className="font-sans text-xs font-bold text-brand-navy-800 uppercase tracking-wider block">Quick References</span>
              <ul className="text-xs text-brand-navy-500 space-y-1.5">
                <li><button onClick={() => handleNavClick('theory')} className="hover:text-academic-accent transition-colors">Impulse-Momentum Principle</button></li>
                <li><button onClick={() => handleNavClick('diagrams')} className="hover:text-academic-accent transition-colors">Vane Vector Components</button></li>
                <li><button onClick={() => handleNavClick('calculator')} className="hover:text-academic-accent transition-colors">Dynamic Force Solvers</button></li>
              </ul>
            </div>

            <div className="space-y-2 text-left md:text-right">
              <span className="font-sans text-xs font-bold text-brand-navy-800 uppercase tracking-wider block">Lab Information</span>
              <p className="font-sans text-xs text-brand-navy-500 leading-relaxed">
                Course: Hydraulics & Fluid Machinery<br />
                Academic Resource Center<br />
                Licensed under MIT Creative Commons
              </p>
            </div>
          </div>
          
          <div className="border-t border-brand-navy-100 mt-8 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
            <Caption className="text-brand-navy-400">
              &copy; {new Date().getFullYear()} Fluid Mechanics Education. All rights reserved.
            </Caption>
            <div className="flex gap-4 text-xs text-brand-navy-400">
              <a href="#" className="hover:text-brand-navy-600 transition-colors">Terms of Service</a>
              <span className="text-brand-navy-200">|</span>
              <a href="#" className="hover:text-brand-navy-600 transition-colors">Privacy Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export const PageContainer: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = '',
}) => {
  return (
    <div className={`max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 ${className}`}>
      {children}
    </div>
  );
};

interface SectionWrapperProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  className?: string;
}

export const SectionWrapper: React.FC<SectionWrapperProps> = ({
  children,
  title,
  subtitle,
  className = '',
}) => {
  return (
    <section className={`py-6 space-y-4 ${className}`}>
      {(title || subtitle) && (
        <div className="space-y-1">
          {subtitle && <Subheading>{subtitle}</Subheading>}
          {title && <Heading2 className="border-b-0 pb-0">{title}</Heading2>}
        </div>
      )}
      <div className="pt-2">
        {children}
      </div>
    </section>
  );
};
