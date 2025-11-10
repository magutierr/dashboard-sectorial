import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const benefitsList = [
  {
    title: "Instant Comparisons",
    description: "Quickly understand how your company compares to others in the same sector with side-by-side visualizations."
  },
  {
    title: "Centralized Intelligence",
    description: "Access key financial indicators without reading multiple annual reports or scouring disparate databases."
  },
  {
    title: "Strategic Clarity",
    description: "Identify areas of strength and opportunities for improvement to make faster, data-driven strategic decisions."
  },
  {
    title: "Always Up-to-Date",
    description: "Benchmarks refer to the latest public data available, ensuring you aren't making decisions based on old news."
  }
];

const Benefits: React.FC = () => {
  return (
    <section id="benefits" className="py-20 md:py-32 bg-slate-50" aria-labelledby="benefits-heading">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 id="benefits-heading" className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Make decisions with confidence.
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Stop guessing where you stand. Start knowing.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 max-w-4xl mx-auto">
          {benefitsList.map((benefit, index) => (
            <div key={index} className="flex items-start gap-4 p-6 bg-white rounded-xl shadow-sm border border-slate-100 transition-all hover:shadow-md">
              <div className="flex-shrink-0 mt-1">
                <CheckCircle2 className="h-6 w-6 text-brand-600" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">{benefit.title}</h3>
                <p className="text-slate-600 leading-relaxed">{benefit.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;