import React, { useState, FormEvent } from 'react';
import { Loader2, CheckCircle, AlertCircle } from 'lucide-react';

type FormState = 'idle' | 'submitting' | 'success' | 'error';

const ContactForm: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [formState, setFormState] = useState<FormState>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    setErrorMessage('');

    // Basic validation
    if (!fullName.trim() || !email.trim()) {
      setFormState('idle');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
       setErrorMessage('Please enter a valid email address.');
       setFormState('idle');
       return;
    }

    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      // In a real app, you would POST to an API endpoint here.
      // console.log('Lead captured:', { fullName, email });
      setFormState('success');
      setFullName('');
      setEmail('');
    } catch (error) {
      setFormState('error');
      setErrorMessage('Something went wrong. Please try again later.');
    }
  };

  return (
    <section id="early-access" className="py-24 bg-brand-700" aria-labelledby="cta-heading">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          
          <div className="text-white">
            <h2 id="cta-heading" className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              Join Early Access
            </h2>
            <p className="mt-6 text-xl text-brand-100 max-w-md">
              Be among the first to explore a faster, clearer way to benchmark your company’s performance against the market.
            </p>
            <ul className="mt-10 space-y-4 text-brand-50">
              <li className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-brand-300" />
                <span>Exclusive beta access</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-brand-300" />
                <span>Priority onboarding support</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-brand-300" />
                <span>Influence product roadmap</span>
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-2xl md:p-10">
            {formState === 'success' ? (
              <div className="flex flex-col items-center justify-center text-center py-8 space-y-4 animate-fadeIn">
                <div className="h-16 w-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle size={32} />
                </div>
                <h3 className="text-2xl font-bold text-slate-900">You're on the list!</h3>
                <p className="text-slate-600">
                  Thank you for your interest in Foresight. We'll be in touch soon with your early access invitation.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6" noValidate aria-label="Early access form">
                <div>
                  <label htmlFor="fullName" className="block text-sm font-medium text-slate-700 mb-1">
                    Full Name <span className="text-brand-600" aria-hidden="true">*</span>
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full rounded-md border-slate-300 shadow-sm px-4 py-3 border focus:border-brand-500 focus:ring-brand-500 sm:text-sm text-slate-900"
                    placeholder="Jane Doe"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">
                    Work Email <span className="text-brand-600" aria-hidden="true">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-md border-slate-300 shadow-sm px-4 py-3 border focus:border-brand-500 focus:ring-brand-500 sm:text-sm text-slate-900"
                    placeholder="jane@company.com"
                  />
                </div>

                {errorMessage && (
                  <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 p-3 rounded-md" role="alert">
                    <AlertCircle size={16} />
                    {errorMessage}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={formState === 'submitting'}
                  className="w-full flex items-center justify-center rounded-lg bg-brand-600 px-8 py-4 text-base font-semibold text-white shadow-sm hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 disabled:opacity-70 disabled:cursor-not-allowed transition-all"
                >
                  {formState === 'submitting' ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Securing your spot...
                    </>
                  ) : (
                    'Get Early Access'
                  )}
                </button>
                <p className="text-xs text-center text-slate-500 mt-4">
                  We respect your privacy. No spam, ever.
                </p>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactForm;