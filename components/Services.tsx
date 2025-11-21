import React from 'react';
import { Stethoscope, Sparkles, Shield, Heart } from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    { icon: <Stethoscope />, title: "General Dentistry", desc: "Routine checkups, cleanings, and fillings to maintain optimal oral health.", price: "$50 - $150" },
    { icon: <Sparkles />, title: "Cosmetic Whitening", desc: "Professional laser whitening for a brighter smile in just one session.", price: "$200 - $400" },
    { icon: <Shield />, title: "Implants & Crowns", desc: "Durable, natural-looking restorations for missing or damaged teeth.", price: "$800+" },
    { icon: <Heart />, title: "Orthodontics", desc: "Invisalign and traditional braces to align your teeth perfectly.", price: "Consultation" },
  ];

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-slate-900 mb-4">World-Class Treatments</h2>
        <p className="text-slate-500 max-w-2xl mx-auto">From routine checkups to complex surgeries, we use AI-assisted technology to ensure the best results.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((s, i) => (
          <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-lg hover:-translate-y-1 transition-all group">
            <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
              {React.cloneElement(s.icon as React.ReactElement, { className: "w-6 h-6" })}
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-3">{s.title}</h3>
            <p className="text-slate-500 mb-6 leading-relaxed text-sm h-20">{s.desc}</p>
            <div className="flex justify-between items-center pt-4 border-t border-slate-50">
              <span className="text-blue-600 font-bold">{s.price}</span>
              <button className="text-sm text-slate-400 hover:text-blue-600 font-medium">Learn more →</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;