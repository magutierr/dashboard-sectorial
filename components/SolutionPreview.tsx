import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, Legend } from 'recharts';
import { Building2, Zap, ShoppingCart, Layers, ChevronDown } from 'lucide-react';

// Data with specific, valuable indicators per sector and quarter
// Added 'lowerIsBetter' flag for metrics where a lower score is preferable (e.g., Churn)
const SECTOR_DATA = {
  Technology: {
    Q1: [
      { name: 'Gross Margin', company: 72, industry: 70 },
      { name: 'MRR Growth', company: 28, industry: 24 },
      { name: 'Churn Rate', company: 3.2, industry: 6.1, lowerIsBetter: true },
    ],
    Q2: [
      { name: 'Gross Margin', company: 74, industry: 71 },
      { name: 'MRR Growth', company: 30, industry: 24 },
      { name: 'Churn Rate', company: 2.9, industry: 5.9, lowerIsBetter: true },
    ],
    Q3: [
      { name: 'Gross Margin', company: 78, industry: 72 },
      { name: 'MRR Growth', company: 34, industry: 25 },
      { name: 'Churn Rate', company: 2.4, industry: 5.8, lowerIsBetter: true },
    ],
    Q4: [
      { name: 'Gross Margin', company: 80, industry: 73 },
      { name: 'MRR Growth', company: 38, industry: 26 },
      { name: 'Churn Rate', company: 2.1, industry: 5.6, lowerIsBetter: true },
    ],
  },
  Retail: {
    Q1: [
      { name: 'Gross Margin', company: 42, industry: 40 },
      { name: 'Online Mix', company: 32, industry: 26 },
      { name: 'Cart Abandon', company: 68, industry: 72, lowerIsBetter: true },
    ],
    Q2: [
      { name: 'Gross Margin', company: 44, industry: 40 },
      { name: 'Online Mix', company: 35, industry: 27 },
      { name: 'Cart Abandon', company: 65, industry: 71, lowerIsBetter: true },
    ],
    Q3: [
      { name: 'Gross Margin', company: 46, industry: 41 },
      { name: 'Online Mix', company: 38, industry: 28 },
      { name: 'Cart Abandon', company: 62, industry: 70, lowerIsBetter: true },
    ],
    Q4: [
      { name: 'Gross Margin', company: 52, industry: 43 },
      { name: 'Online Mix', company: 45, industry: 30 },
      { name: 'Cart Abandon', company: 58, industry: 68, lowerIsBetter: true },
    ],
  },
  Energy: {
    Q1: [
      { name: 'EBITDA Margin', company: 30, industry: 28 },
      { name: 'Cap. Factor', company: 88, industry: 84 },
      { name: 'Debt Ratio', company: 48, industry: 56, lowerIsBetter: true },
    ],
    Q2: [
      { name: 'EBITDA Margin', company: 32, industry: 29 },
      { name: 'Cap. Factor', company: 90, industry: 84 },
      { name: 'Debt Ratio', company: 45, industry: 55, lowerIsBetter: true },
    ],
    Q3: [
      { name: 'EBITDA Margin', company: 35, industry: 30 },
      { name: 'Cap. Factor', company: 92, industry: 85 },
      { name: 'Debt Ratio', company: 42, industry: 55, lowerIsBetter: true },
    ],
    Q4: [
      { name: 'EBITDA Margin', company: 38, industry: 31 },
      { name: 'Cap. Factor', company: 94, industry: 86 },
      { name: 'Debt Ratio', company: 40, industry: 54, lowerIsBetter: true },
    ],
  },
};

type SectorKey = keyof typeof SECTOR_DATA;

type Quarter = 'Q1' | 'Q2' | 'Q3' | 'Q4';

const SolutionPreview: React.FC = () => {
  const [activeSector, setActiveSector] = useState<SectorKey>('Technology');
  const [activeQuarter, setActiveQuarter] = useState<Quarter>('Q3');

  const handleSectorChange = (sector: SectorKey) => {
    setActiveSector(sector);
  };

  // Helper to determine if company performance is better than industry
  const isPerformanceGood = (company: number, industry: number, lowerIsBetter?: boolean) => {
    return lowerIsBetter ? company <= industry : company >= industry;
  };

  return (
    <section id="solution" className="py-16 md:py-20 bg-slate-900 text-white overflow-hidden" aria-labelledby="solution-heading">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

          <div className="lg:w-5/12">
            <h2 id="solution-heading" className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              All your benchmarks. <br />
              <span className="text-brand-400">One agile platform.</span>
            </h2>
            <p className="mt-6 text-lg text-slate-300">
                <i>Foresight</i> brings all relevant benchmarks together. Select your industry and instantly access aggregated data such as average margins, growth rates and specific operational KPIs.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <button
                onClick={() => handleSectorChange('Technology')}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors ${activeSector === 'Technology' ? 'bg-white text-brand-900' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
              >
                <Building2 size={16} /> Technology
              </button>
              <button
                onClick={() => handleSectorChange('Retail')}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors ${activeSector === 'Retail' ? 'bg-white text-brand-900' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
              >
                <ShoppingCart size={16} /> Retail
              </button>
              <button
                onClick={() => handleSectorChange('Energy')}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors ${activeSector === 'Energy' ? 'bg-white text-brand-900' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
              >
                <Zap size={16} /> Energy
              </button>
              <p className="mt-4 text-lg text-slate-300">
                Experience clarity designed for informed strategic decision-making.
              </p>
            </div>

            <p className="mt-6 flex items-center gap-2 text-sm text-slate-400">
              <Layers size={16} className="text-brand-400 flex-shrink-0" />
              <span>Access benchmarks for 10+ other sectors in the full platform.</span>
            </p>
          </div>

          {/* Interactive Mockup */}
          <div className="lg:w-7/12 w-full">
            <div className="relative rounded-xl border border-slate-800 bg-slate-950/50 p-2 shadow-2xl backdrop-blur-sm">
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-500/10 to-emerald-500/10 rounded-xl pointer-events-none"></div>

              {/* Mockup Window Header */}
              <div className="flex items-center gap-2 border-b border-slate-800 px-4 py-3 bg-slate-900/80 rounded-t-lg">
                <div className="flex gap-1.5">
                  <div className="h-3 w-3 rounded-full bg-slate-700"></div>
                  <div className="h-3 w-3 rounded-full bg-slate-700"></div>
                  <div className="h-3 w-3 rounded-full bg-slate-700"></div>
                </div>
                <div className="mx-auto text-xs font-medium text-slate-500">foresight.com/dashboard</div>
              </div>

              {/* Mockup Content */}
              <div className="p-6 bg-slate-900 rounded-b-lg">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                    {activeSector === 'Technology' && <Building2 className="text-brand-400" size={20} />}
                    {activeSector === 'Retail' && <ShoppingCart className="text-brand-400" size={20} />}
                    {activeSector === 'Energy' && <Zap className="text-brand-400" size={20} />}
                    {activeSector} Sector Overview
                  </h3>
                  <div className="relative">
                    <select
                      value={activeQuarter}
                      onChange={(e) => setActiveQuarter(e.target.value as Quarter)}
                      className="appearance-none bg-slate-800 text-slate-300 text-sm rounded-lg pl-3 pr-8 py-1.5 border border-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent cursor-pointer hover:bg-slate-700 transition-colors"
                    >
                      <option value="Q1">Q1 2025 Data</option>
                      <option value="Q2">Q2 2025 Data</option>
                      <option value="Q3">Q3 2025 Data</option>
                      <option value="Q4">Q4 2025 Data</option>
                    </select>
                    <ChevronDown size={14} className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                  </div>
                </div>

                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={SECTOR_DATA[activeSector][activeQuarter]}
                      margin={{ top: 20, right: 30, left: 0, bottom: 5 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                      <XAxis
                        dataKey="name"
                        stroke="#94a3b8"
                        tick={{ fill: '#94a3b8', fontSize: 12 }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <YAxis
                        stroke="#94a3b8"
                        tick={{ fill: '#94a3b8', fontSize: 12 }}
                        axisLine={false}
                        tickLine={false}
                        tickFormatter={(value) => `${value}%`}
                      />
                      <Tooltip
                        cursor={{ fill: '#1e293b', opacity: 0.5 }}
                        contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#f8fafc' }}
                        formatter={(value: number) => [`${value}%`, '']}
                      />
                      <Legend wrapperStyle={{ paddingTop: '20px' }} />
                      <Bar name="Your Company" dataKey="company" fill="#22c55e" radius={[4, 4, 0, 0]} maxBarSize={60}>
                        {
                          SECTOR_DATA[activeSector][activeQuarter].map((entry, index) => (
                            <Cell
                              key={`cell-${index}`}
                              fill={isPerformanceGood(entry.company, entry.industry, entry.lowerIsBetter) ? '#22c55e' : '#3b82f6'}
                            />
                          ))
                        }
                      </Bar>
                      <Bar name="Industry Avg." dataKey="industry" fill="#64748b" radius={[4, 4, 0, 0]} maxBarSize={60} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-4 text-xs text-center text-slate-500 sr-only">
                  Bar chart showing {activeSector} sector comparison.
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SolutionPreview;