import React, { useEffect, useState } from 'react';
import { Calendar, FileText, Download, Eye, Plus, ArrowRight, Heart, Loader2 } from 'lucide-react';

export default function PatientDashboard({ queueData, onNavigate, onReset }) {
  const [liveTime, setLiveTime] = useState('11:06 AM');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      let hrs = now.getHours();
      const mins = String(now.getMinutes()).padStart(2, '0');
      const ampm = hrs >= 12 ? 'PM' : 'AM';
      hrs = hrs % 12 || 12;
      setLiveTime(`${hrs}:${mins} ${ampm}`);
    };
    updateTime();
    const timer = setInterval(updateTime, 60000);
    return () => clearInterval(timer);
  }, []);

  // Find actual wait time for our core user (Arjun Mehta) from the queue if they exist
  const ourAppointment = queueData.patients.find(p => p.name === 'Arjun Mehta' && p.status === 'Waiting');
  const positionInLine = ourAppointment 
    ? queueData.patients.filter(p => p.status === 'Waiting' && p.registeredAt <= ourAppointment.registeredAt).length 
    : 3;

  const estimatedWait = ourAppointment ? ourAppointment.waitMinutes : 15;

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Hero Welcome banner */}
      <section className="flex justify-between items-end border-b border-slate-100 pb-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-800 tracking-tight">Welcome back, Arjun</h2>
          <p className="text-slate-500 font-light mt-1">You have an active progress tracker for your hospital queue visit today.</p>
        </div>
        <div className="hidden md:block text-right">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Local Hospital Time</p>
          <p className="text-3xl font-extrabold text-[#003d9b] font-mono mt-0.5">{liveTime}</p>
        </div>
      </section>

      {/* Bento Grid Stats Rows */}
      <div className="grid grid-cols-12 gap-6">
        
        {/* Quick metrics column */}
        <div className="col-span-12 lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-150 shadow-[0_2px_8px_rgba(0,0,0,0.02)] flex flex-col justify-between hover:shadow-md transition-all">
            <span className="text-xs font-semibold text-[#003d9b] uppercase tracking-wider mb-4">Next Appointment</span>
            <span className="text-2xl font-extrabold text-slate-800 font-mono">11:30 AM</span>
            <span className="text-xs text-slate-400 font-light mt-4">In 45 minutes</span>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-150 shadow-[0_2px_8px_rgba(0,0,0,0.02)] flex flex-col justify-between hover:shadow-md transition-all">
            <span className="text-xs font-semibold text-[#00687a] uppercase tracking-wider mb-4">Queue Position</span>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-extrabold text-slate-800 font-mono">#{positionInLine}</span>
              <span className="text-xs text-slate-400 font-light font-mono">in line</span>
            </div>
            <span className="text-xs text-slate-400 font-light mt-4">Dr. Arvind Sharma</span>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-150 shadow-[0_2px_8px_rgba(0,0,0,0.02)] flex flex-col justify-between hover:shadow-md transition-all">
            <span className="text-xs font-semibold text-[#7b2600] uppercase tracking-wider mb-4">Pending Records</span>
            <span className="text-2xl font-extrabold text-slate-800 font-mono">2</span>
            <span className="text-xs text-amber-600 font-medium mt-4">Action required</span>
          </div>
        </div>

        {/* Real-time active queue container */}
        <div className="col-span-12 lg:col-span-4 bg-[#003d9b] text-white p-6 rounded-2xl shadow-[0_4px_16px_rgba(0,3d,9b,0.15)] relative overflow-hidden flex flex-col justify-between min-h-[170px]">
          <div className="relative z-10">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-bold tracking-tight">Active Queue Status</h3>
                <p className="text-xs text-sky-200 opacity-80 mt-0.5">Cardiology Department</p>
              </div>
              <Heart className="w-8 h-8 text-sky-400 animate-pulse" />
            </div>

            <div className="mb-4">
              <p className="text-xs text-sky-100 font-light">Estimated Wait Time</p>
              <p className="text-4xl font-black font-mono tracking-tight mt-1">
                {estimatedWait} <span className="text-base font-normal text-sky-200">mins</span>
              </p>
            </div>
          </div>

          <div className="relative z-10 pt-2 border-t border-white/10">
            <div className="flex justify-between text-xs font-mono font-medium mb-1">
              <span>Current serving: #42</span>
              <span>Your Turn: #{ourAppointment ? ourAppointment.tokenNumber : '45'}</span>
            </div>
            <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden">
              <div 
                className="bg-[#6ae1ff] h-full transition-all duration-1000" 
                style={{ width: `${Math.max(20, Math.min(100, (42 / (ourAppointment ? parseInt(ourAppointment.tokenNumber) || 45 : 45)) * 100))}%` }} 
              />
            </div>
          </div>

          {/* Background decal */}
          <div className="absolute -right-8 -bottom-8 opacity-[0.08] pointer-events-none transform rotate-12">
            <Heart className="w-32 h-32" />
          </div>
        </div>
      </div>

      {/* Main Bottom Section Layoutsplit */}
      <div className="grid grid-cols-12 gap-6 pt-2">
        
        {/* Left Column: Upcoming Appointments */}
        <div className="col-[#003d9b] col-span-12 lg:col-span-7 space-y-4">
          <div className="flex justify-between items-center mb-1">
            <h3 className="text-xl font-bold text-slate-800 tracking-tight">Upcoming Appointments</h3>
            <button 
              onClick={() => onNavigate('view-queue')}
              className="text-sm font-semibold text-[#003d9b] hover:underline"
            >
              View Full Queue List
            </button>
          </div>

          <div className="space-y-4">
            
            {/* Active Card 1 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-150 shadow-[0_2px_8px_rgba(0,0,0,0.01)] hover:border-[#dae2ff] transition-all group">
              <div className="flex items-start sm:items-center gap-4">
                <div className="bg-[#f0f3fd] p-3 rounded-xl flex flex-col items-center min-w-[65px]">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Oct</span>
                  <span className="text-2xl font-black text-[#003d9b] font-mono leading-none mt-1">24</span>
                </div>
                
                <div className="flex-grow">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center">
                    <div>
                      <h4 className="font-bold text-slate-800 group-hover:text-[#003d9b] transition-colors leading-tight">Dr. Ananya Sharma</h4>
                      <p className="text-xs text-slate-500 mt-1 font-light">Cardiologist • Consultation Session</p>
                    </div>
                    <div className="text-left sm:text-right mt-2 sm:mt-0">
                      <p className="text-sm font-semibold text-slate-800 font-mono">11:30 AM</p>
                      <span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-600/20 mt-1">
                        Confirmed
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex justify-end gap-3">
                <button 
                  onClick={() => onNavigate('register')}
                  className="px-4 py-1.5 rounded-lg border border-[#003d9b] text-[#003d9b] font-semibold text-xs hover:bg-slate-50 cursor-pointer"
                >
                  Reschedule
                </button>
                <button 
                  onClick={() => onNavigate('token-view')}
                  className="px-4 py-1.5 rounded-lg bg-[#003d9b] text-white font-semibold text-xs hover:bg-[#002f78] cursor-pointer"
                >
                  View Live Tracking Card
                </button>
              </div>
            </div>

            {/* Inactive Card 2 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-150 opacity-95">
              <div className="flex items-start sm:items-center gap-4">
                <div className="bg-[#faf8ff] p-3 rounded-xl flex flex-col items-center min-w-[65px]">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Oct</span>
                  <span className="text-2xl font-black text-[#00687a] font-mono leading-none mt-1">28</span>
                </div>
                
                <div className="flex-grow">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center">
                    <div>
                      <h4 className="font-bold text-slate-800">Dr. Vikram Malhotra</h4>
                      <p className="text-xs text-slate-500 mt-1 font-light">General Surgeon • Status Follow-up</p>
                    </div>
                    <div className="text-left sm:text-right mt-2 sm:mt-0">
                      <p className="text-sm font-semibold text-slate-800 font-mono">09:15 AM</p>
                      <span className="inline-flex items-center rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-700/10 mt-1">
                        In Queue
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="text-center pt-2">
              <button 
                onClick={onReset}
                className="text-xs text-slate-400 hover:text-slate-600 underline font-mono"
                title="Resets backend in-memory queue to fresh mock data"
              >
                Reset Demo Queue to Original State
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Promotion cards and health record links */}
        <div className="col-span-12 lg:col-span-5 space-y-6">
          
          {/* Quick Register card banner (Slightly warm/tertiary colors per mockup) */}
          <div 
            onClick={() => onNavigate('register')}
            className="bg-[#adecff]/70 text-[#001f26] p-6 rounded-2xl shadow-[0_2px_8px_rgba(0,0,0,0.01)] flex items-center justify-between group cursor-pointer overflow-hidden relative border border-[#6ae1ff]/40 hover:bg-[#6ae1ff]/30 transition-all"
          >
            <div className="relative z-10 py-1">
              <h4 className="text-lg font-bold tracking-tight">Register Appointment</h4>
              <p className="text-xs opacity-90 mt-1 mb-4 max-w-[200px] font-light">Find on-duty specialists and book waitlist spots instantly.</p>
              <button className="bg-[#003d9b] text-white px-4 py-2 rounded-full text-xs font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                <span>Start List Registration</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
            
            {/* Massive vector watermarks */}
            <Calendar className="w-36 h-36 absolute -right-6 -bottom-6 opacity-[0.12] group-hover:scale-105 transition-transform" />
          </div>

          {/* Health Records card (White themed list) */}
          <div className="bg-white p-6 rounded-2xl border border-slate-150 shadow-[0_2px_8px_rgba(0,0,0,0.01)] flex flex-col justify-between">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Patient Virtual Health Records</h4>
            
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-[#ffdbcf] text-[#812800] rounded-xl flex-shrink-0">
                  <FileText className="w-5 h-5" />
                </div>
                <div className="flex-grow min-w-0">
                  <p className="text-sm font-bold text-slate-800 truncate">Lab Report - Blood Count</p>
                  <p className="text-xs text-slate-400 font-light mt-0.5">Uploaded yesterday</p>
                </div>
                <button className="text-[#003d9b] bg-slate-100 hover:bg-slate-200 p-2.5 rounded-full cursor-pointer transition-colors flex-shrink-0">
                  <Download className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center gap-4">
                <div className="p-3 bg-[#e1e2ec] text-slate-600 rounded-xl flex-shrink-0">
                  <FileText className="w-5 h-5" />
                </div>
                <div className="flex-grow min-w-0">
                  <p className="text-sm font-bold text-slate-800 truncate">Prescription - Cardiology</p>
                  <p className="text-xs text-slate-400 font-light mt-0.5">Updated 3 days ago</p>
                </div>
                <button className="text-[#003d9b] bg-slate-100 hover:bg-slate-200 p-2.5 rounded-full cursor-pointer transition-colors flex-shrink-0">
                  <Eye className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
