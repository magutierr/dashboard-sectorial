import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-slate-50 py-20 md:py-32 lg:py-40" aria-labelledby="hero-heading">
      {/* Background decorative elements */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute -top-[30%] -right-[10%] h-[500px] w-[500px] rounded-full bg-brand-100/40 blur-3xl" />
        <div className="absolute top-[60%] -left-[10%] h-[300px] w-[300px] rounded-full bg-brand-50/60 blur-3xl" />
      </div>

      <div className="container relative z-10 mx-auto flex flex-col items-center px-4 text-center md:px-6">
        <div className="inline-flex items-center rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-sm font-medium text-brand-700 mb-6 md:mb-8">
          <span className="flex h-2 w-2 rounded-full bg-brand-600 mr-2 animate-pulse"></span>
          Now accepting early access requests
        </div>
        <h1 id="hero-heading" className="max-w-4xl text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl md:text-6xl lg:text-7xl">
          See How Your Company <br className="hidden md:block" />
          <span className="text-brand-600">Stacks Up</span> Against the Industry
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600 md:text-xl">
          Dashboard Sectorial helps you instantly visualize key industry averages and compare your company’s performance without reading endless reports.
        </p>
        <div className="mt-10 flex flex-col w-full sm:w-auto sm:flex-row items-center justify-center gap-4">
          <a
            href="#early-access"
            className="inline-flex h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-brand-600 px-8 text-base font-semibold text-white shadow-lg shadow-brand-600/20 transition-all hover:bg-brand-700 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
          >
            Request Early Access
            <ArrowRight size={18} />
          </a>
          <a
            href="#solution"
            className="inline-flex h-12 w-full sm:w-auto items-center justify-center rounded-lg border border-slate-200 bg-white px-8 text-base font-medium text-slate-900 shadow-sm transition-colors hover:bg-slate-50 hover:text-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
          >
            See how it works
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;