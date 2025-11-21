import React from 'react';
import { ChevronRight, ShieldCheck, Activity, CalendarCheck } from 'lucide-react';

const Hero: React.FC<{ onJoin: () => void }> = ({ onJoin }) => {
  return (
    <div className="relative overflow-hidden bg-slate-50">
      {/* Abstract Background Shapes */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-100 rounded-full opacity-50 blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-cyan-100 rounded-full opacity-50 blur-3xl translate-y-1/3 -translate-x-1/3 pointer-events-none"></div>

      <div className="container mx-auto px-4 pt-24 pb-32 flex flex-col md:flex-row items-center relative z-10">
        
        {/* Text Content */}
        <div className="md:w-1/2 text-center md:text-left mb-12 md:mb-0">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-blue-100 text-blue-600 text-xs font-bold mb-6 uppercase tracking-widest shadow-sm">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
            AI-Powered Dentistry
          </div>

          <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 mb-6 leading-tight">
            Smart Care for <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">
              Brighter Smiles
            </span>
          </h1>

          <p className="text-slate-600 text-lg md:text-xl max-w-xl mb-10 leading-relaxed md:mx-0 mx-auto">
            Experience the future of dental care. Instant AI diagnosis from photos, 
            smart scheduling, and automated treatment plans for modern clinics.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button 
              onClick={onJoin}
              className="px-8 py-4 bg-blue-600 text-white rounded-full font-bold text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-600/20 flex items-center justify-center gap-2"
            >
              Book Appointment <ChevronRight className="w-5 h-5" />
            </button>
            <button className="px-8 py-4 bg-white border border-slate-200 text-slate-700 rounded-full font-bold text-lg hover:bg-slate-50 transition-colors">
              For Clinics
            </button>
          </div>
        </div>

        {/* Feature Graphic */}
        <div className="md:w-1/2 relative">
          <div className="bg-white p-6 rounded-3xl shadow-2xl border border-slate-100 relative z-10 max-w-md mx-auto">
             <div className="flex items-center gap-4 mb-6 border-b border-slate-100 pb-4">
               <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                 <Activity className="w-6 h-6" />
               </div>
               <div>
                 <div className="font-bold text-slate-800">AI Diagnosis Ready</div>
                 <div className="text-xs text-slate-500">Analysis complete in 1.2s</div>
               </div>
             </div>
             <div className="space-y-3">
               <div className="h-2 bg-slate-100 rounded-full w-3/4"></div>
               <div className="h-2 bg-slate-100 rounded-full w-full"></div>
               <div className="h-2 bg-slate-100 rounded-full w-5/6"></div>
             </div>
             <div className="mt-6 flex gap-2">
                <div className="flex-1 bg-green-50 text-green-700 py-2 text-center rounded-lg text-sm font-bold">Healthy</div>
                <div className="flex-1 bg-slate-50 text-slate-500 py-2 text-center rounded-lg text-sm">No Cavities</div>
             </div>
          </div>
          
          {/* Floating Badge */}
          <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl border border-slate-100 flex items-center gap-3 z-20">
             <div className="bg-green-100 p-2 rounded-full text-green-600"><CalendarCheck className="w-5 h-5" /></div>
             <div>
               <div className="text-sm font-bold text-slate-800">Next Available</div>
               <div className="text-xs text-slate-500">Tomorrow, 10:00 AM</div>
             </div>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="container mx-auto px-4 py-20 border-t border-slate-200">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
           {[
             { title: "Computer Vision Diagnosis", desc: "Upload photos for instant cavity and gum health screening." },
             { title: "Automated Notes", desc: "Dentists can dictate notes that are automatically structured by AI." },
             { title: "Smart Scheduling", desc: "Our AI receptionist finds the perfect slot for your treatment." }
           ].map((f, i) => (
             <div key={i} className="p-8 bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
               <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600 font-bold mb-4">0{i+1}</div>
               <h3 className="text-xl font-bold text-slate-900 mb-3">{f.title}</h3>
               <p className="text-slate-500 leading-relaxed">{f.desc}</p>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
};

export default Hero;