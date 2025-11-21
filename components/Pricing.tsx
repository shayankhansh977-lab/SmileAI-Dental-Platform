import React from 'react';
import { Check } from 'lucide-react';

const Pricing: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-16 bg-slate-50">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-slate-900 mb-4">Plans for Every Clinic</h2>
        <p className="text-slate-500">Simple SaaS pricing for dental practices of all sizes.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {[
          { name: 'Starter', price: '$99', features: ['1 Dentist', 'Basic Patient Records', 'Email Reminders', 'Standard Support'] },
          { name: 'Professional', price: '$249', features: ['Up to 5 Dentists', 'AI Diagnosis (100/mo)', 'SMS & Email Reminders', 'Revenue Analytics', 'Priority Support'], highlight: true },
          { name: 'Enterprise', price: 'Custom', features: ['Unlimited Dentists', 'Unlimited AI Analysis', 'Multi-Location Support', 'Custom Integrations', '24/7 Dedicated Manager'] }
        ].map((plan, i) => (
          <div key={i} className={`relative bg-white p-8 rounded-2xl shadow-sm border ${plan.highlight ? 'border-blue-500 shadow-xl' : 'border-slate-200'}`}>
            {plan.highlight && (
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-bold uppercase">
                Most Popular
              </div>
            )}
            <h3 className="text-xl font-bold text-slate-800 mb-2">{plan.name}</h3>
            <div className="text-4xl font-black text-slate-900 mb-6">{plan.price}<span className="text-lg text-slate-400 font-normal">/mo</span></div>
            
            <ul className="space-y-4 mb-8">
              {plan.features.map((f, j) => (
                <li key={j} className="flex items-center gap-3 text-slate-600 text-sm">
                  <div className="p-1 bg-green-100 rounded-full text-green-600"><Check className="w-3 h-3" /></div>
                  {f}
                </li>
              ))}
            </ul>

            <button className={`w-full py-3 rounded-lg font-bold transition-all ${plan.highlight ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}>
              Choose Plan
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Pricing;