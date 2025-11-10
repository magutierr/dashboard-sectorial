import React from 'react';
import { FileSearch, BarChart3, Clock } from 'lucide-react';

const Problem: React.FC = () => {
  return (
    <section id="problem" className="bg-white py-20 md:py-32" aria-labelledby="problem-heading">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center mb-16">
          <h2 id="problem-heading" className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Benchmarking shouldn't be this hard.
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Business leaders often struggle to determine whether their company is outperforming or lagging behind industry peers.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3 max-w-5xl mx-auto">
          <div className="flex flex-col items-start p-6 rounded-2xl bg-slate-50 border border-slate-100">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-red-100 text-red-600 mb-6">
              <FileSearch size={24} />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-2">Scattered Data</h3>
            <p className="text-slate-600">
              Financial benchmarks are hidden across dozens of disparate PDFs, databases, and annual reports, making collection tedious.
            </p>
          </div>
          
          <div className="flex flex-col items-start p-6 rounded-2xl bg-slate-50 border border-slate-100">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-amber-100 text-amber-600 mb-6">
              <Clock size={24} />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-2">Time Consuming</h3>
            <p className="text-slate-600">
              Manual analysis takes weeks. By the time you have a clear view of your competitive standing, the market has already moved.
            </p>
          </div>

          <div className="flex flex-col items-start p-6 rounded-2xl bg-slate-50 border border-slate-100">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-slate-200 text-slate-700 mb-6">
              <BarChart3 size={24} />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-2">Lack of Context</h3>
            <p className="text-slate-600">
              Internal numbers mean little without external context. It's difficult to know if 15% growth is good when the industry average is 25%.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Problem;