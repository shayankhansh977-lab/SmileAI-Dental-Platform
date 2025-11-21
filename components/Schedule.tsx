import React, { useState } from 'react';
import { Appointment } from '../types';
import { Calendar, Clock, User, CheckCircle } from 'lucide-react';
import { chatWithReceptionist } from '../services/geminiService';

const MOCK_SLOTS = [
  '09:00 AM', '10:30 AM', '02:00 PM', '03:30 PM'
];

const Appointments: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [bookingStage, setBookingStage] = useState(0); // 0: Select, 1: Confirm, 2: Chat
  const [chatInput, setChatInput] = useState('');
  const [chatHistory, setChatHistory] = useState<{role:string, text:string}[]>([
      { role: 'model', text: 'Hello! I am SmileBot. How can I help you schedule your visit today?' }
  ]);

  const handleChat = async () => {
      if(!chatInput) return;
      const newMsg = { role: 'user', text: chatInput };
      setChatHistory(prev => [...prev, newMsg]);
      setChatInput('');
      
      const response = await chatWithReceptionist(chatInput, `Date selected: ${selectedDate}`);
      setChatHistory(prev => [...prev, { role: 'model', text: response }]);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Booking Calendar Side */}
        <div className="flex-1">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-6 border-b border-slate-100">
              <h2 className="text-2xl font-bold text-slate-800">Book Appointment</h2>
              <p className="text-slate-500">Select a date and time for your visit.</p>
            </div>
            
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
               <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Select Date</label>
                  <input 
                    type="date" 
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
                  />
                  <div className="mt-6">
                      <label className="block text-sm font-bold text-slate-700 mb-2">Available Slots</label>
                      <div className="grid grid-cols-2 gap-3">
                          {MOCK_SLOTS.map(slot => (
                              <button key={slot} className="p-3 text-sm border border-slate-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 hover:text-blue-600 transition-all text-slate-600">
                                  {slot}
                              </button>
                          ))}
                      </div>
                  </div>
               </div>

               <div className="bg-blue-50 rounded-xl p-6 border border-blue-100 flex flex-col justify-center items-center text-center">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-blue-600 mb-4 shadow-sm">
                      <Calendar className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-slate-800">Need help?</h3>
                  <p className="text-sm text-slate-600 mb-4">Our AI receptionist can find the best slot for you.</p>
                  <button 
                    onClick={() => setBookingStage(2)}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-blue-700 transition-colors"
                  >
                      Chat with Assistant
                  </button>
               </div>
            </div>
          </div>
        </div>

        {/* AI Chat Side Panel */}
        {bookingStage === 2 && (
            <div className="w-full md:w-80 bg-white rounded-xl shadow-lg border border-slate-200 flex flex-col h-[500px]">
                <div className="p-4 border-b border-slate-100 bg-blue-600 text-white rounded-t-xl">
                    <div className="font-bold flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                        SmileBot Assistant
                    </div>
                </div>
                <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-50">
                    {chatHistory.map((msg, i) => (
                        <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${
                                msg.role === 'user' ? 'bg-blue-600 text-white rounded-br-none' : 'bg-white text-slate-700 border border-slate-200 rounded-bl-none'
                            }`}>
                                {msg.text}
                            </div>
                        </div>
                    ))}
                </div>
                <div className="p-3 bg-white border-t border-slate-200 flex gap-2">
                    <input 
                        className="flex-1 bg-slate-50 border border-slate-200 rounded-lg px-3 text-sm focus:outline-none focus:border-blue-500"
                        placeholder="Type a message..."
                        value={chatInput}
                        onChange={e => setChatInput(e.target.value)}
                        onKeyDown={e => e.key === 'Enter' && handleChat()}
                    />
                    <button onClick={handleChat} className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700">
                        <CheckCircle className="w-4 h-4" />
                    </button>
                </div>
            </div>
        )}
      </div>
    </div>
  );
};

export default Appointments;