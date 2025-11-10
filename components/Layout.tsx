import React, { ReactNode } from 'react';
import { TrendingUp, Linkedin, Twitter, Youtube } from 'lucide-react';

interface LayoutProps {
  children: ReactNode;
}

const Header: React.FC = () => (
  <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/90 backdrop-blur-sm">
    <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
      <div className="flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-white">
          <TrendingUp size={20} strokeWidth={2.5} />
        </div>
        <span className="text-xl font-bold tracking-tight text-slate-900">ForeSight</span>
      </div>
      <nav className="hidden md:flex items-center gap-6">
        <a href="#problem" className="text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors">The Problem</a>
        <a href="#solution" className="text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors">Solution</a>
        <a href="#benefits" className="text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors">Benefits</a>
      </nav>
      <a
        href="#early-access"
        className="inline-flex h-9 items-center justify-center rounded-md bg-brand-600 px-4 py-2 text-sm font-medium text-white shadow transition-colors hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
      >
        Get Early Access
      </a>
    </div>
  </header>
);

const Footer: React.FC = () => (
  <footer className="border-t border-slate-200 bg-white py-12 md:py-16">
    <div className="container mx-auto px-4 md:px-6">
      <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-brand-600 text-white">
            <TrendingUp size={14} strokeWidth={2.5} />
          </div>
          <span className="text-lg font-bold text-slate-900">ForeSight</span>
        </div>
        <p className="text-sm text-slate-500">
          © {new Date().getFullYear()} Foresight. All rights reserved.
        </p>
        <div className="flex items-center gap-4">
          <a href="mailto:hello@foresight.com" className="text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors">
            hello@foresight.com
          </a>
          <div className="h-4 w-px bg-slate-300 hidden md:block"></div>
          <div className="flex gap-4 text-slate-400">
            <a href="#" aria-label="LinkedIn" className="hover:text-brand-600 transition-colors">
              <Linkedin size={20} />
            </a>
            <a href="#" aria-label="Twitter" className="hover:text-brand-600 transition-colors">
              <Twitter size={20} />
            </a>
            <a href="#" aria-label="YouTube" className="hover:text-brand-600 transition-colors">
              <Youtube size={20} />
            </a>
          </div>
        </div>
      </div>
    </div>
  </footer>
);

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      {children}
      <Footer />
    </div>
  );
};

export default Layout;