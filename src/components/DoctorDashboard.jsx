import React, { useState } from 'react';
import { CheckCircle, Users, Clock, History, FileText, CheckCheck, Play, SkipForward, PauseCircle, AlertTriangle, Filter, ListCollapse, Loader2 } from 'lucide-react';

export default function DoctorDashboard({ queueData, onUpdateQueue }) {
  const [submittingAction, setSubmittingAction] = useState(false);
  const [activeTab, setActiveTab] = useState('mon'); // Mon, tue, wed, etc
  const [showHistoryModal, setShowHistoryModal] = useState(false);

  // Filter out the active "In Session" patient
  const inSessionPatient = queueData.patients.find(p => p.status === 'In Session');
  
  // Filter other waiting lists
  const waitingPatients = queueData.patients.filter(p => p.status === 'Waiting');
  const emergencyPatients = queueData.patients.filter(p => p.status === 'Emergency');
  const completedPatients = queueData.patients.filter(p => p.status === 'Completed');

  const executeQueueAction = async (endpoint) => {
    setSubmittingAction(true);
    try {
      const res = await fetch(endpoint, { method: 'POST' });
      if (res.ok) {
        onUpdateQueue(); // Trigger parent load
      } else {
        alert('Could not update queue.');
      }
    } catch (err) {
      console.error('Error posting queue action:', err);
    } finally {
      setSubmittingAction(false);
    }
  };

  const handleMarkCompleted = () => {
    if (!inSessionPatient) return;
    executeQueueAction(`/api/queue/complete/${inSessionPatient.id}`);
  };

  const handleCallNext = () => {
    executeQueueAction('/api/queue/call-next');
  };

  const handleSkip = () => {
    if (!inSessionPatient) return;
    executeQueueAction(`/api/queue/skip/${inSessionPatient.id}`);
  };

  const handlePauseToggle = () => {
    executeQueueAction('/api/queue/pause');
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Top statistics rows */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border-l-4 border-[#003d9b] border-slate-100 shadow-[0_2px_8px_rgba(0,0,0,0.01)] flex items-center justify-between">
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">Total Seen Today</p>
            <h3 className="text-3xl font-extrabold text-slate-800 font-mono mt-1">{queueData.stats.totalSeenToday}</h3>
          </div>
          <div className="p-3.5 bg-[#dae2ff] text-[#003d9b] rounded-2xl">
            <CheckCircle className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border-l-4 border-[#00687a] border-slate-100 shadow-[0_2px_8px_rgba(0,0,0,0.01)] flex items-center justify-between">
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">Remaining Patients</p>
            <h3 className="text-3xl font-extrabold text-slate-800 font-mono mt-1">
              {String(queueData.stats.remainingCount).padStart(2, '0')}
            </h3>
          </div>
          <div className="p-3.5 bg-[#adecff] text-[#00687a] rounded-2xl">
            <Users className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border-l-4 border-amber-600 border-slate-100 shadow-[0_2px_8px_rgba(0,0,0,0.01)] flex items-center justify-between">
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">Avg Session Duration</p>
            <h3 className="text-3xl font-extrabold text-slate-800 font-mono mt-1">
              {queueData.stats.averageSessionTime} <span className="text-base font-normal text-slate-500">min</span>
            </h3>
          </div>
          <div className="p-3.5 bg-[#ffdbcf] text-[#a33500] rounded-2xl">
            <Clock className="w-5 h-5" />
          </div>
        </div>
      </section>

      {/* Main doctor layoutsplit */}
      <div className="grid grid-cols-12 gap-6">
        
        {/* Left Side: Current active patient card & calendar slots */}
        <div className="col-span-12 lg:col-span-8 space-y-6">
          
          {/* Active Consultation Glass Card */}
          <div className="bg-[#faf8ff] p-6 rounded-3xl border border-[#dae2ff] shadow-[0_4px_16px_rgba(0,61,155,0.03)] relative overflow-hidden flex flex-col justify-between">
            <div className="absolute top-0 right-0 p-6">
              <span className="px-4 py-2 bg-[#003d9b] text-white font-bold text-xs rounded-full shadow-md tracking-wider uppercase font-mono animate-pulse">
                {inSessionPatient ? 'In Session' : 'NO PATIENT LOADED'}
              </span>
            </div>

            {inSessionPatient ? (
              <div className="flex flex-col md:flex-row gap-6 items-start">
                <div className="relative">
                  <div className="w-24 h-24 rounded-2xl bg-[#f0f3fd] flex items-center justify-center font-black text-[#003d9b] text-3xl font-mono shadow-sm">
                    {inSessionPatient.name.split(' ').map(n=>n[0]).join('')}
                  </div>
                  <div className="absolute -bottom-2 -right-2 bg-white px-2 py-1 border border-slate-200 rounded-lg shadow-sm">
                    <p className="text-[10px] font-black text-[#003d9b] font-mono leading-none">Token #{inSessionPatient.tokenNumber}</p>
                  </div>
                </div>

                <div className="flex-grow">
                  <h2 className="text-2xl font-black text-slate-800 tracking-tight">{inSessionPatient.name}</h2>
                  <div className="flex gap-6 mt-2 text-xs text-slate-500 font-light">
                    <p>Age: <span className="font-semibold text-slate-800 font-mono">{inSessionPatient.age} years</span></p>
                    <p>Blood: <span className="font-semibold text-slate-800 font-mono">{inSessionPatient.bloodGroup || 'A+'}</span></p>
                    <p>Category: <span className="font-semibold text-slate-800 font-mono">{inSessionPatient.problem}</span></p>
                  </div>

                  <div className="mt-4">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">Reason for Visit</p>
                    <p className="text-[#003d9b] text-sm italic font-medium leading-relaxed max-w-[550px] mt-1 font-serif">
                      "{inSessionPatient.reason}"
                    </p>
                  </div>

                  <div className="mt-4 flex gap-6 text-xs text-slate-500">
                    <button 
                      onClick={() => setShowHistoryModal(true)}
                      className="flex items-center gap-1 font-semibold text-[#003d9b] hover:underline cursor-pointer"
                    >
                      <History className="w-3.5 h-3.5" /> View Medical History
                    </button>
                    <span className="text-slate-250">|</span>
                    <button 
                      onClick={() => alert("Latest Prescription is loaded dynamically. Mrs. Kamala is diagnosed with tachycardia symptoms.")}
                      className="flex items-center gap-1 font-semibold text-[#003d9b] hover:underline cursor-pointer"
                    >
                      <FileText className="w-3.5 h-3.5" /> View Last Prescription
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="py-12 text-center select-none text-slate-400 flex flex-col items-center justify-center space-y-4">
                <Users className="w-16 h-16 opacity-30 text-[#003d9b]" />
                <h3 className="font-bold text-lg text-slate-600">No Patient Currently Active</h3>
                <p className="text-xs max-w-[340px] font-light">Select "Call Next Patient" below to retrieve the highest priority token waiting in line.</p>
              </div>
            )}

            {/* Doctor Controls Operations Bar */}
            <div className="mt-8 pt-6 border-t border-slate-200/50 flex flex-wrap gap-4 items-center justify-between">
              <div className="flex flex-wrap gap-4">
                
                {/* Complete consult */}
                <button
                  disabled={!inSessionPatient || submittingAction}
                  onClick={handleMarkCompleted}
                  className="px-5 py-3 bg-[#003d9b] text-white font-bold rounded-xl text-xs flex items-center gap-2 hover:bg-[#002f78] disabled:opacity-50 disabled:pointer-events-none active:scale-95 transition-all cursor-pointer"
                >
                  <CheckCheck className="w-4 h-4" />
                  <span>Mark as Completed</span>
                </button>

                {/* Call Next Patient */}
                <button
                  disabled={submittingAction}
                  onClick={handleCallNext}
                  className="px-5 py-3 border border-[#003d9b] text-[#003d9b] bg-white font-bold rounded-xl text-xs flex items-center gap-2 hover:bg-slate-50 active:scale-95 transition-all cursor-pointer"
                >
                  <SkipForward className="w-4 h-4" />
                  <span>Call Next Patient</span>
                </button>

                {/* Skip patient */}
                <button
                  disabled={!inSessionPatient || submittingAction}
                  onClick={handleSkip}
                  className="px-5 py-3 bg-slate-100 hover:bg-slate-250 border border-slate-200 text-slate-700 font-bold rounded-xl text-xs flex items-center gap-2 active:scale-95 transition-all cursor-pointer"
                >
                  <span>Skip Patient</span>
                </button>
              </div>

              {/* Pause Queue */}
              <button
                onClick={handlePauseToggle}
                className={`px-5 py-3 rounded-xl font-bold text-xs flex items-center gap-2 transition-all cursor-pointer ${
                  queueData.isPaused
                    ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100/50'
                    : 'bg-[#ffdad6] text-[#93000a] hover:bg-[#ffdad6]/80'
                }`}
              >
                <PauseCircle className="w-4 h-4" />
                <span>{queueData.isPaused ? 'Resume live queue' : 'Pause queue'}</span>
              </button>
            </div>
          </div>

          {/* Availability schedules calendar */}
          <div className="bg-white p-6 rounded-2xl border border-slate-150">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-slate-800 tracking-tight">Active Weekly Availability Slots</h3>
              <button 
                onClick={() => alert("Please consult custom admin rules to override general shifts.")}
                className="text-[#003d9b] font-bold text-xs hover:underline flex items-center gap-1 cursor-pointer"
              >
                Edit On-Duty Slots
              </button>
            </div>

            <div className="grid grid-[#003d9b] grid-cols-7 gap-2">
              {[
                { key: 'mon', day: 'MON', status: '09:00 - 14:00' },
                { key: 'tue', day: 'TUE', status: '09:00 - 14:00' },
                { key: 'wed', day: 'WED', status: '09:00 - 14:00' },
                { key: 'thu', day: 'THU', status: '14:00 - 18:00' },
                { key: 'fri', day: 'FRI', status: '09:00 - 14:00' },
                { key: 'sat', day: 'SAT', status: 'WEEKEND OFF', off: true },
                { key: 'sun', day: 'SUN', status: 'WEEKEND OFF', off: true }
              ].map((d) => (
                <div
                  key={d.key}
                  className={`flex flex-col items-center gap-2 p-3 rounded-xl border text-center ${
                    d.off
                      ? 'bg-slate-50 border-slate-200 opacity-60 text-slate-400'
                      : 'bg-[#dae2ff]/20 border-[#dae2ff] text-[#003d9b]'
                  }`}
                >
                  <span className="text-[10px] font-bold uppercase tracking-wider">{d.day}</span>
                  <span className="text-[11px] font-mono leading-tight">{d.status}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: LIVE QUEUE PANELS Matches Image 4 */}
        <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
          <div className="bg-white rounded-3xl border border-slate-150 overflow-hidden flex flex-col h-full max-h-[580px]">
            
            <header className="p-6 bg-slate-50 border-b border-slate-100 flex justify-between items-center">
              <div>
                <h3 className="text-lg font-bold text-slate-800 tracking-tight">Live Intake list</h3>
                <p className="text-xs text-slate-400 font-mono mt-0.5">
                  {queueData.patients.filter(p=>p.status==='Waiting'||p.status==='Emergency').length} patients waiting
                </p>
              </div>
              <button className="text-slate-400 hover:text-slate-600">
                <Filter className="w-4 h-4" />
              </button>
            </header>

            <div className="p-4 overflow-y-auto space-y-4 flex-grow scrollbar-thin">
              
              {/* Emergency list Cases highlighted */}
              {emergencyPatients.map((p) => (
                <div
                  key={p.id}
                  className="bg-rose-500/5 hover:bg-rose-500/10 border-2 border-rose-500 rounded-2xl p-4 animate-pulse flex gap-4 transition-all"
                >
                  <div className="w-12 h-12 rounded-xl bg-rose-500 text-white flex items-center justify-center font-bold font-mono text-sm shadow-sm flex-shrink-0">
                    EMG
                  </div>
                  <div className="flex-grow min-w-0">
                    <h4 className="text-sm font-bold text-slate-800 truncate">{p.name}</h4>
                    <p className="text-xs text-rose-600 font-bold flex items-center gap-1 mt-0.5">
                      <AlertTriangle className="w-3.5 h-3.5 text-rose-500" />
                      {p.reason}
                    </p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-[10px] text-slate-400 font-mono">WAIT</p>
                    <p className="text-sm font-black text-rose-600 font-mono">{p.waitMinutes}m</p>
                  </div>
                </div>
              ))}

              {/* Waiting patient cards */}
              {waitingPatients.map((p) => (
                <div
                  key={p.id}
                  className="bg-white border border-slate-200 hover:border-slate-350 hover:bg-slate-50 rounded-2xl p-4 flex gap-4 transition-all"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#dae2ff] text-[#003d9b] flex items-center justify-center font-bold font-mono text-sm flex-shrink-0">
                    #{p.tokenNumber}
                  </div>
                  <div className="flex-grow min-w-0">
                    <h4 className="text-sm font-bold text-slate-800 truncate">{p.name}</h4>
                    <p className="text-xs text-slate-400 font-light truncate mt-0.5">{p.reason}</p>
                  </div>
                  <div className="text-right flex-shrink-0 animate-pulse">
                    <p className="text-[10px] text-slate-400 font-mono">ETA</p>
                    <p className="text-sm font-bold text-[#00687a] font-mono">{p.waitMinutes}m</p>
                  </div>
                </div>
              ))}

              {/* Empty state list */}
              {waitingPatients.length === 0 && emergencyPatients.length === 0 && (
                <div className="py-20 text-center select-none text-slate-400 font-light flex flex-col items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-300 font-mono">∅</span>
                  <p className="text-xs">No patients waiting in queue</p>
                </div>
              )}
            </div>

            <footer className="p-4 bg-slate-100 border-t border-slate-100">
              <button 
                onClick={() => alert("Comprehensive digital log tracking is hosted globally for chief medical records.")}
                className="w-full py-3 bg-white hover:bg-slate-50 text-slate-600 border border-slate-200 font-bold rounded-xl text-xs flex items-center justify-center gap-2 cursor-pointer transition-all"
              >
                <ListCollapse className="w-4 h-4 text-slate-400" />
                <span>Full Digital Waiting Logs</span>
              </button>
            </footer>
          </div>
        </div>
      </div>

      {/* History modal decoration */}
      {showHistoryModal && (
        <div className="fixed inset-0 bg-slate-800/60 flex items-center justify-center p-4 z-[999]">
          <div className="bg-white p-6 rounded-2xl max-w-md w-full space-y-4">
            <h3 className="text-lg font-bold text-slate-800 tracking-tight">Virtual Medical History</h3>
            <div className="space-y-3 font-light text-xs text-slate-600 leading-relaxed">
              <p>• <strong>Patient:</strong> Mrs. Kamala Sharma (62 years)</p>
              <p>• Diagnosed with Mild Hypertensive Heart disease back on May 2024. Regularly consumes daily prescription targets of Cardivas 3.125mg for managing pulse rates.</p>
              <p>• <strong>Recent updates:</strong> Complained about short physical breaths on morning walks. Advised to proceed with brief clinical 5-min wellness exercises before consults.</p>
            </div>
            <div className="pt-2 flex justify-end">
              <button 
                onClick={() => setShowHistoryModal(false)}
                className="bg-[#003d9b] text-white font-bold py-2 px-4 rounded-xl text-xs hover:bg-[#002f78] cursor-pointer"
              >
                Close History Board
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
