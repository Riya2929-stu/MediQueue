import React, { useState, useEffect } from 'react';
import { Timer, UserCheck, MessageSquare, AlertCircle, Megaphone, BellRing, Sparkles, BookOpen, MapPin, CheckCircle, Wifi } from 'lucide-react';

export default function LiveQueueTracker({ registeredToken, queueData, onNavigate, onCancelAppointment }) {
  const [notifySms, setNotifySms] = useState(false);
  const [showSmsAlert, setShowSmsAlert] = useState(false);

  // If the user hasn't registered a token yet, choose Arjun Mehta's default seed mock ticket (Token 45) so the demo can be viewed immediately!
  const targetToken = registeredToken || queueData.patients.find(p => p.name === 'Arjun Mehta') || {
    tokenNumber: '45',
    name: 'Arjun Mehta',
    doctorName: 'Dr. Arvind Sharma',
    problem: 'Cardiology',
    waitMinutes: 18,
    status: 'Waiting'
  };

  const isEmergency = targetToken.priority === 'Emergency' || targetToken.tokenNumber?.startsWith('EMG');

  // Currently serving is usually token #42 as per mockup or the actual 'In Session' token on the server
  const activePatient = queueData.patients.find(p => p.status === 'In Session') || { tokenNumber: '42' };
  const nowServingToken = activePatient.tokenNumber;

  // Compile vertical/horizontal visual stack of preceding tokens
  // Preceding list between serving and us
  const precedingQueue = queueData.patients.filter(p => p.status === 'Waiting');

  useEffect(() => {
    if (notifySms) {
      setShowSmsAlert(true);
      const timer = setTimeout(() => setShowSmsAlert(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [notifySms]);

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Breadcrumbs Navigation */}
      <nav className="flex items-center gap-1 text-xs font-bold text-slate-400 uppercase tracking-widest">
        <span>Dashboard</span>
        <span className="text-slate-300">/</span>
        <span className="text-[#003d9b]">Live Queue Tracking</span>
      </nav>

      <div className="grid grid-cols-12 gap-6">
        
        {/* Main Status Display Panel */}
        <section className="col-span-12 lg:col-span-8 bg-white p-6 md:p-8 rounded-2xl border border-slate-150 shadow-[0_2px_12px_rgba(0,0,0,0.02)] relative overflow-hidden space-y-6">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#f0f3fd] rounded-full -mr-32 -mt-32 blur-3xl opacity-30 pointer-events-none" />

          {/* Card Header status */}
          <header className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 relative z-10 pb-6 border-b border-slate-100">
            <div>
              <h2 className="text-2xl font-black text-slate-800 tracking-tight">Your Virtual Queue Status</h2>
              <p className="text-sm text-slate-400 font-light mt-1">
                Patient: <span className="font-bold text-slate-700">{targetToken.name || 'Arjun Mehta'}</span> | {targetToken.doctorName} ({targetToken.problem})
              </p>
            </div>
            
            <div className="bg-emerald-50 text-emerald-850 px-4 py-2 rounded-full flex items-center gap-2 border border-emerald-100/30 animate-pulse flex-shrink-0 w-fit">
              <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full" />
              <span className="text-xs font-bold uppercase tracking-wider">Moving Steadily</span>
            </div>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center pt-2">
            
            {/* Tokens metrics display */}
            <div className="flex flex-col gap-6">
              <div className="flex justify-between items-end border-b border-slate-100 pb-4">
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">Now Serving</p>
                  <p className="text-5xl font-black text-[#003d9b] font-mono leading-none tracking-tighter mt-1">{nowServingToken}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">Your Token</p>
                  <p className="text-5xl font-black text-[#00687a] font-mono leading-none tracking-tighter mt-1">{targetToken.tokenNumber}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#dae2ff] text-[#003d9b] rounded-full flex items-center justify-center flex-shrink-0 shadow-sm">
                  <Timer className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-medium uppercase font-mono">Estimated Waiting Time</p>
                  <p className="text-xl font-bold text-slate-800 tracking-tight mt-0.5">
                    ~ {targetToken.waitMinutes} mins <span className="text-xs text-slate-400 font-light font-sans">(AI Predicted)</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Queue Stepper Timeline Grid matches Image 3 */}
            <div className="bg-slate-50 border border-slate-150 rounded-2xl p-6 relative overflow-hidden h-44 flex items-end">
              <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(circle_at_2px_2px,#434654_1px,transparent_0)] bg-[size:16px_16px]" />
              
              <div className="flex-grow flex justify-between items-end relative z-10">
                
                {/* Served Item */}
                <div className="flex flex-col items-center gap-2">
                  <div className="w-10 h-10 bg-[#003d9b] rounded-full flex items-center justify-center text-white ring-4 ring-[#003d9b]/20">
                    <UserCheck className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-bold text-[#003d9b] font-mono">#{nowServingToken}</span>
                </div>

                <div className="flex-grow border-t-2 border-dashed border-slate-200 mb-5 mx-1" />

                {/* Next placeholder */}
                <div className="flex flex-col items-center gap-2 opacity-40">
                  <div className="w-8 h-8 bg-slate-400 rounded-full flex items-center justify-center text-white">
                    <span className="text-xs font-bold leading-none font-mono">#43</span>
                  </div>
                  <span className="text-[10px] font-bold font-mono">Wait</span>
                </div>

                <div className="flex-grow border-t-2 border-dashed border-slate-200 mb-5 mx-1" />

                {/* You token indicator */}
                <div className="flex flex-col items-center gap-2">
                  <div className="w-12 h-12 bg-[#00687a] text-white rounded-full flex items-center justify-center font-mono font-black ring-4 ring-[#00687a]/25 shadow-md">
                    <span>{targetToken.tokenNumber}</span>
                  </div>
                  <span className="text-xs font-black text-[#00687a] tracking-tight">{isEmergency ? 'EMG' : 'You'}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive footer and alerts triggers */}
          <div className="pt-6 border-t border-slate-100 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <label className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={notifySms}
                  onChange={(e) => setNotifySms(e.target.checked)}
                  className="rounded border-slate-250 text-[#003d9b] focus:ring-[#003d9b]/30 w-5 h-5 cursor-pointer"
                />
                <span className="text-sm font-medium text-slate-700 group-hover:text-[#003d9b] transition-colors">
                  Notify me via SMS when 1 person left
                </span>
              </label>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => onNavigate('register')}
                className="px-5 py-2 hover:bg-slate-50 border border-slate-200 text-slate-700 font-bold rounded-xl text-xs cursor-pointer transition-colors"
              >
                Reschedule
              </button>
              <button
                onClick={() => onCancelAppointment(targetToken.id)}
                className="bg-rose-500 hover:bg-rose-600 text-white px-5 py-2 font-bold rounded-xl text-xs cursor-pointer transition-all shadow-sm active:scale-95"
              >
                Cancel Appointment
              </button>
            </div>
          </div>
        </section>

        {/* Right Sidebar panels: Hospital announcements & Health Advice */}
        <section className="col-span-12 lg:col-span-4 flex flex-col gap-6">
          <div className="bg-[#e1e2ec] p-6 rounded-2xl flex-1 border border-slate-300 flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Megaphone className="w-5 h-5 text-[#003d9b]" />
                <h3 className="font-bold text-slate-800 tracking-tight">Hospital Announcements</h3>
              </div>
              
              <div className="space-y-4">
                <div className="bg-white p-4 rounded-xl border-l-4 border-[#00687a] shadow-sm">
                  <p className="text-xs text-[#00687a] font-bold uppercase tracking-wider mb-1">Canteen Discount</p>
                  <p className="text-xs text-slate-600 font-light">Show your token at the 2nd floor cafe for 15% off while you wait.</p>
                </div>

                <div className="bg-white p-4 rounded-xl border-l-4 border-[#003d9b] shadow-sm">
                  <p className="text-xs text-[#003d9b] font-bold uppercase tracking-wider mb-1">Health Check BP Monitor</p>
                  <p className="text-xs text-slate-600 font-light font-serif">Complimentary BMI and blood pressure screenings available at Counter 4.</p>
                </div>
              </div>
            </div>
            
            <div className="text-slate-500 text-[10px] uppercase font-bold tracking-widest mt-6 flex items-center gap-1">
              <Wifi className="w-3.5 h-3.5 text-emerald-500 animate-pulse" />
              <span>LIVE BULLETINS ACTIVE</span>
            </div>
          </div>

          {/* AI Advisor Health Tip card */}
          <div className="bg-gradient-to-br from-[#003d9b] to-[#002866] text-white p-6 rounded-2xl shadow-md relative overflow-hidden group">
            <div className="relative z-10 space-y-4">
              <Sparkles className="w-8 h-8 text-[#6ae1ff]" />
              <h3 className="font-bold text-lg leading-tight">AI Clinical Health Tip</h3>
              <p className="text-xs text-[#c4d2ff] opacity-90 leading-relaxed font-light font-serif">
                Drinking plenty of fresh water or hydrating prior to your Cardiology session keeps heart beats normal and yields highly precise ECG diagnosis.
              </p>
              <button className="bg-white hover:bg-slate-100 text-[#003d9b] font-bold text-xs py-2 px-4 rounded-lg w-full transition-colors">
                Read Advanced Clinical Advice
              </button>
            </div>
            
            {/* Background vector */}
            <Sparkles className="w-32 h-32 absolute -right-6 -bottom-6 opacity-[0.05] pointer-events-none group-hover:scale-105 transition-transform" />
          </div>
        </section>
      </div>

      {/* Dynamic SMS alert toast */}
      <div
        className={`fixed bottom-6 left-1/2 -translate-x-1/2 bg-slate-900 text-white px-6 py-4 rounded-full shadow-2xl z-[100] flex items-center gap-3 border border-slate-800 transition-all duration-500 ${
          showSmsAlert ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0 pointer-events-none'
        }`}
      >
        <BellRing className="w-5 h-5 text-[#6ae1ff] animate-bounce" />
        <span className="text-xs font-mono font-bold uppercase tracking-wider">✓ SMS Alerts Activated for Token {targetToken.tokenNumber}</span>
      </div>

      {/* "While You Wait" interactive grid cards from mockup */}
      <section className="space-y-4 pt-4">
        <h3 className="text-xl font-bold text-slate-800 tracking-tight">While You Wait</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1 */}
          <div className="bg-white border border-slate-150 rounded-2xl overflow-hidden hover:shadow-md transition-all cursor-pointer group">
            <div className="h-40 bg-slate-100 flex items-center justify-center font-mono font-bold text-slate-400 group-hover:scale-105 transition-transform">
              WELLNESS
            </div>
            <div className="p-4">
              <span className="text-xs font-bold text-[#003d9b] uppercase tracking-widest font-mono">Wellness Advice</span>
              <h4 className="text-sm font-bold text-slate-800 mt-1">5-Min Waiting Room Physical Breathing Exercises</h4>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white border border-slate-150 rounded-2xl overflow-hidden hover:shadow-md transition-all cursor-pointer group">
            <div className="h-40 bg-slate-150 flex items-center justify-center font-mono font-bold text-slate-400 group-hover:scale-105 transition-transform">
              NEWS
            </div>
            <div className="p-4">
              <span className="text-xs font-bold text-[#00687a] uppercase tracking-widest font-mono">Specialist Columns</span>
              <h4 className="text-sm font-bold text-slate-800 mt-1">Understanding Heart Health 101 experts reviews</h4>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white border border-slate-150 rounded-2xl overflow-hidden hover:shadow-md transition-all cursor-pointer group">
            <div className="h-40 bg-slate-100 flex items-center justify-center font-mono font-bold text-slate-400 group-hover:scale-105 transition-transform">
              FACILITY
            </div>
            <div className="p-4">
              <span className="text-xs font-bold text-[#7b2600] uppercase tracking-widest font-mono">Location Guidance</span>
              <h4 className="text-sm font-bold text-slate-800 mt-1">Interactive Map of Floor 3 Outpatient clinics</h4>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
