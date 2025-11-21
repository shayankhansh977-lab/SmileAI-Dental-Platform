import React, { useState, useRef } from 'react';
import { UserProfile, TreatmentPlan, Appointment, ClinicalNote } from '../types';
import { analyzeDentalImage, generateTreatmentPlan, structureClinicalNote } from '../services/geminiService';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { 
  Activity, Calendar, Upload, FileText, DollarSign, 
  Users, Clipboard, Camera, Sparkles, AlertCircle 
} from 'lucide-react';

interface DashboardProps {
  user: UserProfile;
}

const MOCK_REVENUE = [
  { name: 'Mon', amount: 2400 },
  { name: 'Tue', amount: 1398 },
  { name: 'Wed', amount: 9800 },
  { name: 'Thu', amount: 3908 },
  { name: 'Fri', amount: 4800 },
  { name: 'Sat', amount: 3800 },
];

const Dashboard: React.FC<DashboardProps> = ({ user }) => {
  const [activeTab, setActiveTab] = useState(user.role === 'DENTIST' ? 'overview' : 'history');
  
  // Patient AI State
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [diagnosisLoading, setDiagnosisLoading] = useState(false);
  const [aiTreatmentPlan, setAiTreatmentPlan] = useState<TreatmentPlan | null>(null);
  
  // Dentist AI State
  const [clinicalNoteInput, setClinicalNoteInput] = useState('');
  const [structuredNote, setStructuredNote] = useState<ClinicalNote['structuredData'] | null>(null);
  const [noteLoading, setNoteLoading] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Handlers
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setSelectedImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const runDiagnosis = async () => {
    if (!selectedImage) return;
    setDiagnosisLoading(true);
    // Strip base64 header
    const base64Data = selectedImage.split(',')[1];
    const plan = await analyzeDentalImage(base64Data);
    setAiTreatmentPlan(plan);
    setDiagnosisLoading(false);
  };

  const runNoteStructure = async () => {
    if (!clinicalNoteInput) return;
    setNoteLoading(true);
    const structured = await structureClinicalNote(clinicalNoteInput);
    setStructuredNote(structured);
    setNoteLoading(false);
  };

  // --- RENDER: DENTIST VIEW ---
  if (user.role === 'DENTIST' || user.role === 'ADMIN') {
    return (
      <div className="space-y-8 pb-12">
        <div className="flex justify-between items-end">
          <div>
            <h2 className="text-3xl font-bold text-slate-800">Dr. {user.name}</h2>
            <p className="text-slate-500">Clinic Administrator Dashboard</p>
          </div>
          <div className="flex gap-2 bg-white p-1 rounded-lg border border-slate-200">
            {['overview', 'patients', 'notes'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-md text-sm font-medium capitalize transition-all ${
                  activeTab === tab ? 'bg-blue-50 text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-blue-50 rounded-lg"><Users className="w-5 h-5 text-blue-600" /></div>
                <span className="text-slate-500 font-medium">Total Patients</span>
              </div>
              <div className="text-3xl font-bold text-slate-900">1,284</div>
              <div className="text-xs text-green-500 mt-1">+12% from last month</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-green-50 rounded-lg"><DollarSign className="w-5 h-5 text-green-600" /></div>
                <span className="text-slate-500 font-medium">Revenue</span>
              </div>
              <div className="text-3xl font-bold text-slate-900">$42,500</div>
              <div className="text-xs text-green-500 mt-1">+5% from last month</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-purple-50 rounded-lg"><Calendar className="w-5 h-5 text-purple-600" /></div>
                <span className="text-slate-500 font-medium">Appointments</span>
              </div>
              <div className="text-3xl font-bold text-slate-900">38</div>
              <div className="text-xs text-slate-400 mt-1">Scheduled for today</div>
            </div>

            <div className="md:col-span-3 bg-white p-6 rounded-xl shadow-sm border border-slate-100 h-80">
              <h3 className="text-lg font-semibold text-slate-800 mb-6">Weekly Revenue</h3>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={MOCK_REVENUE}>
                  <defs>
                    <linearGradient id="colorRv" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="#f1f5f9" />
                  <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                  <Area type="monotone" dataKey="amount" stroke="#3b82f6" fillOpacity={1} fill="url(#colorRv)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {activeTab === 'notes' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
              <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-600" />
                Dictation / Raw Notes
              </h3>
              <textarea
                className="w-full h-64 p-4 bg-slate-50 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none text-slate-700"
                placeholder="Type or paste patient notes here (e.g., 'Patient presents with severe pain in lower left molar, sensitivity to cold...')"
                value={clinicalNoteInput}
                onChange={(e) => setClinicalNoteInput(e.target.value)}
              />
              <button
                onClick={runNoteStructure}
                disabled={noteLoading || !clinicalNoteInput}
                className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium transition-colors flex justify-center items-center gap-2 disabled:opacity-50"
              >
                {noteLoading ? <span className="animate-spin">⟳</span> : <Sparkles className="w-4 h-4" />}
                Generate Structured Record
              </button>
            </div>

            <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
              <h3 className="text-lg font-semibold text-slate-800 mb-4">Structured Output</h3>
              {structuredNote ? (
                <div className="space-y-4">
                  <div className="bg-white p-4 rounded-lg border border-slate-200">
                    <div className="text-xs text-slate-400 uppercase font-bold mb-1">Chief Complaint</div>
                    <p className="text-slate-700">{structuredNote.chiefComplaint}</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg border border-slate-200">
                    <div className="text-xs text-slate-400 uppercase font-bold mb-1">Observations</div>
                    <p className="text-slate-700">{structuredNote.observations}</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg border border-slate-200">
                    <div className="text-xs text-slate-400 uppercase font-bold mb-1">Treatment Plan</div>
                    <p className="text-slate-700">{structuredNote.plan}</p>
                  </div>
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-slate-400">
                  <Clipboard className="w-12 h-12 mb-3 opacity-20" />
                  <p>AI generated record will appear here</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }

  // --- RENDER: PATIENT VIEW ---
  return (
    <div className="space-y-8 pb-12">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-slate-800">Welcome, {user.name}</h2>
          <p className="text-slate-500">Manage your dental health and appointments.</p>
        </div>
        <div className="flex gap-2 bg-white p-1 rounded-lg border border-slate-200">
          <button
            onClick={() => setActiveTab('history')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${activeTab === 'history' ? 'bg-blue-50 text-blue-600' : 'text-slate-500'}`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('diagnosis')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${activeTab === 'diagnosis' ? 'bg-blue-50 text-blue-600' : 'text-slate-500'}`}
          >
            AI Diagnosis
          </button>
        </div>
      </div>

      {activeTab === 'history' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Upcoming Appointment */}
          <div className="col-span-2 bg-white p-6 rounded-xl shadow-sm border border-slate-100">
            <h3 className="text-lg font-bold text-slate-800 mb-4">Next Appointment</h3>
            <div className="flex items-start gap-4 bg-blue-50 p-4 rounded-lg border border-blue-100">
              <div className="bg-white p-3 rounded-lg text-center min-w-[80px] shadow-sm">
                <div className="text-blue-600 font-bold text-xl">15</div>
                <div className="text-xs text-slate-500 uppercase">Oct</div>
              </div>
              <div>
                <h4 className="font-bold text-slate-800">Dental Cleaning & Checkup</h4>
                <p className="text-slate-600 text-sm mt-1">Dr. Sarah Smith • 09:30 AM</p>
                <p className="text-slate-500 text-xs mt-2 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-green-500"></span> Confirmed
                </p>
              </div>
            </div>
          </div>
          
          {/* Simple Stats */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
            <h3 className="text-lg font-bold text-slate-800 mb-4">Dental Score</h3>
            <div className="flex flex-col items-center justify-center h-40">
              <div className="text-5xl font-black text-blue-600">85</div>
              <div className="text-sm text-slate-500 mt-2">Good Hygiene</div>
              <div className="w-full bg-slate-100 h-2 rounded-full mt-4 overflow-hidden">
                <div className="bg-blue-500 h-full w-[85%]"></div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'diagnosis' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Upload Section */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
            <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <Camera className="w-5 h-5 text-blue-600" />
              Self-Check Diagnosis
            </h3>
            <p className="text-slate-500 text-sm mb-6">
              Upload a clear photo of your teeth or an X-Ray for an instant AI preliminary analysis.
            </p>
            
            <div 
              className="border-2 border-dashed border-slate-200 rounded-xl h-64 flex flex-col items-center justify-center cursor-pointer hover:bg-slate-50 transition-colors relative overflow-hidden"
              onClick={() => fileInputRef.current?.click()}
            >
              {selectedImage ? (
                <img src={selectedImage} alt="Upload" className="w-full h-full object-contain" />
              ) : (
                <>
                  <Upload className="w-10 h-10 text-slate-300 mb-2" />
                  <span className="text-slate-400 font-medium">Click to upload image</span>
                </>
              )}
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept="image/*"
                onChange={handleImageUpload}
              />
            </div>

            <button 
              onClick={runDiagnosis}
              disabled={!selectedImage || diagnosisLoading}
              className="w-full mt-4 bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition-all disabled:opacity-50 flex justify-center items-center gap-2"
            >
              {diagnosisLoading ? <span className="animate-spin">⟳</span> : <Sparkles className="w-4 h-4" />}
              Analyze Now
            </button>
          </div>

          {/* Results Section */}
          <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 min-h-[400px]">
            <h3 className="text-lg font-bold text-slate-800 mb-4">AI Analysis Report</h3>
            
            {aiTreatmentPlan ? (
              <div className="space-y-4 animate-fade-in">
                <div className={`p-4 rounded-lg border ${
                  aiTreatmentPlan.priority === 'High' ? 'bg-red-50 border-red-100 text-red-700' : 
                  aiTreatmentPlan.priority === 'Medium' ? 'bg-yellow-50 border-yellow-100 text-yellow-700' : 
                  'bg-green-50 border-green-100 text-green-700'
                }`}>
                  <div className="flex items-center gap-2 font-bold mb-1">
                    <AlertCircle className="w-4 h-4" />
                    Priority: {aiTreatmentPlan.priority}
                  </div>
                  <p className="text-sm">{aiTreatmentPlan.diagnosis}</p>
                </div>

                <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
                  <h4 className="font-bold text-slate-800 text-sm mb-2">Detailed Findings</h4>
                  <p className="text-slate-600 text-sm leading-relaxed">{aiTreatmentPlan.aiAnalysis}</p>
                </div>

                <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-slate-50 text-slate-500 font-medium">
                      <tr>
                        <th className="p-3">Procedure</th>
                        <th className="p-3">Est. Cost</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {aiTreatmentPlan.procedures.map((proc, idx) => (
                        <tr key={idx}>
                          <td className="p-3 text-slate-700">{proc.name}</td>
                          <td className="p-3 text-slate-900 font-bold">${proc.cost}</td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot className="bg-slate-50">
                      <tr>
                        <td className="p-3 font-bold text-slate-800">Total Estimated</td>
                        <td className="p-3 font-bold text-blue-600">${aiTreatmentPlan.totalCost}</td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-slate-400 text-center p-8">
                <Activity className="w-12 h-12 mb-3 opacity-20" />
                <p>Upload an image to receive an AI-powered assessment of your dental health.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;