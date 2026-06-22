import React, { useState } from 'react';
import { Download, Plus, AlertCircle, Heart, HeartPulse, LineChart, ShieldAlert, Cpu, CheckCircle2, UserPlus, Info, Loader2 } from 'lucide-react';

export default function AdminDashboard({ queueData, doctors, onOnboardDoctor }) {
  const [docName, setDocName] = useState('');
  const [specialization, setSpecialization] = useState('Cardiology');
  const [licenseNumber, setLicenseNumber] = useState('MD-493821-NY');
  const [onboarding, setOnboarding] = useState(false);

  const handleOnboardSub = async (e) => {
    e.preventDefault();
    if (!docName || !licenseNumber) {
      alert('Please fill out all onboarding fields (Name, License, Specialization).');
      return;
    }
    setOnboarding(true);

    const payload = {
      name: docName,
      specialization,
      license: licenseNumber,
      exp: '10+ Yrs Exp',
      rating: 4.8,
      fee: 1000,
      patients: '0'
    };

    try {
      const res = await fetch('/api/practitioners', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (res.ok) {
        onOnboardDoctor(data);
        setDocName('');
        setLicenseNumber('MD-' + Math.floor(100000 + Math.random() * 900000) + '-NY');
        alert(`Successfully onboarded ${data.name} as a certified ${data.specialization} specialist!`);
      } else {
        alert(data.error || 'Server rejected doctor onboarding.');
      }
    } catch (err) {
      console.error('Error onboarding practitioner:', err);
      alert('Network error onboarding doctor.');
    } finally {
      setOnboarding(false);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Dashboard Top Header Section */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-3 border-b border-slate-100 pb-4">
        <div>
          <h2 className="text-3xl font-black text-slate-800 tracking-tight">Operational Command Center</h2>
          <p className="text-sm text-slate-500 font-light mt-1">Real-time oversight of clinical intakes, queue distributions, and practitioner allocations.</p>
        </div>
        
        <div className="flex gap-3">
          <button 
            onClick={() => alert("Report compiled. Downloading comprehensive hospital queue PDF statistics.")}
            className="px-4 py-2 border border-slate-200 hover:bg-slate-50 text-slate-700 bg-white font-bold rounded-xl text-xs flex items-center gap-1 cursor-pointer"
          >
            <Download className="w-4 h-4 text-slate-400" /> Export Hospital Report
          </button>
          
          <button 
            onClick={() => document.getElementById('practitioner-form')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-5 py-2 hover:opacity-95 bg-[#003d9b] text-white font-bold rounded-xl text-xs flex items-center gap-1 cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Add Certified Doctor
          </button>
        </div>
      </div>

      {/* Bento Cards: Indicators row matches Image 5 */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Card 1: Emergency room stats */}
        <div className="bg-white p-6 rounded-2xl border-l-4 border-rose-500 border-slate-100 shadow-[0_2px_8px_rgba(0,0,0,0.01)] flex items-center justify-between hover:shadow-md transition-all">
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">Emergency Room Status</p>
            <h3 className="text-2xl font-black text-slate-800 tracking-tight mt-1">4 Critical</h3>
            <p className="text-xs text-rose-600 font-bold mt-1.5 flex items-center gap-1 leading-none font-mono">
              <span className="text-[#93000a]">▲</span> 12% vs last hr
            </p>
          </div>
          <div className="p-3.5 bg-[#ffdad6] text-[#93000a] rounded-xl flex items-center justify-center">
            <ShieldAlert className="w-5 h-5 animate-bounce" />
          </div>
        </div>

        {/* Card 2: Cardiology */}
        <div className="bg-white p-6 rounded-2xl border-l-4 border-[#003d9b] border-slate-100 shadow-[0_2px_8px_rgba(0,0,0,0.01)] flex items-center justify-between hover:shadow-md transition-all">
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">Cardiology Department</p>
            <h3 className="text-2xl font-black text-slate-800 tracking-tight mt-1">12 In Queue</h3>
            <p className="text-xs text-[#003d9b] font-bold mt-1.5 flex items-center gap-1 leading-none font-mono">
              <span>●</span> 22m avg wait
            </p>
          </div>
          <div className="p-3.5 bg-[#dae2ff] text-[#003d9b] rounded-xl flex items-center justify-center">
            <HeartPulse className="w-5 h-5" />
          </div>
        </div>

        {/* Card 3: OPD Overall */}
        <div className="bg-white p-6 rounded-2xl border-l-4 border-[#00687a] border-slate-100 shadow-[0_2px_8px_rgba(0,0,0,0.01)] flex items-center justify-between hover:shadow-md transition-all">
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">OPD Load Tracker</p>
            <h3 className="text-2xl font-black text-slate-800 tracking-tight mt-1">86 Total</h3>
            <p className="text-xs text-[#00687a] font-bold mt-1.5 flex items-center gap-1 leading-none font-mono">
              <span>✓</span> 42 Completed
            </p>
          </div>
          <div className="p-3.5 bg-sky-100 text-[#001f26] rounded-xl flex items-center justify-center">
            <Cpu className="w-5 h-5" />
          </div>
        </div>
      </section>

      {/* Grid: Graph and Active Wait Lists */}
      <div className="grid grid-cols-12 gap-6">
        
        {/* Waiting trends faux barchart */}
        <div className="col-span-12 lg:col-span-8 bg-white p-6 rounded-2xl border border-slate-150 space-y-4">
          <div className="flex justify-between items-center pb-2">
            <div>
              <h3 className="text-base font-bold text-slate-800 tracking-tight">Waiting Time Trends (Cardiology)</h3>
              <p className="text-xs text-slate-400 font-light">Distribution of minutes before intake</p>
            </div>
            <div className="flex gap-2">
              <span className="px-3 py-1 bg-[#dae2ff] text-[#003d9b] border border-[#dae2ff]/30 text-xs font-bold rounded-full">Hourly</span>
              <span className="px-3 py-1 bg-slate-50 text-slate-400 text-xs font-mono rounded-full border border-slate-100">Daily</span>
            </div>
          </div>

          <div className="h-44 flex items-end justify-between gap-1 w-full relative pt-4 px-2">
            {/* Custom SVG/Bar visuals mimicking graphs in Image 5 */}
            {[20, 35, 55, 80, 50, 38, 22, 15, 28, 42, 60, 30].map((h, idx) => (
              <div 
                key={idx} 
                style={{ height: `${h}%` }} 
                className="bg-[#003d9b]/30 w-full rounded-t-lg hover:bg-[#003d9b]/70 cursor-help transition-all relative group"
                title={`${idx + 8}:00 AM - ${Math.round(h * 0.6)}m wait`}
              >
                {/* Micro tooltip */}
                <span className="absolute bottom-full left-1/2 -translate-x-1/2 bg-slate-900 text-white rounded text-[8px] font-mono px-1 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap mb-1">
                  {Math.round(h * 0.6)}m
                </span>
              </div>
            ))}
            
            {/* Horizontal guidelines */}
            <div className="absolute inset-0 border-b border-dashed border-slate-100 pointer-events-none opacity-50" />
            <div className="absolute inset-0 border-b border-dashed border-slate-100 pointer-events-none opacity-50 translate-y-12" />
          </div>

          <div className="flex justify-between text-[10px] font-bold text-slate-400 font-mono pt-2">
            <span>08:00 AM</span>
            <span>12:00 PM</span>
            <span>04:00 PM</span>
            <span>08:00 PM</span>
          </div>
        </div>

        {/* Doctor Throughput list metrics container */}
        <div className="col-span-12 lg:col-span-4 bg-white p-6 rounded-2xl border border-slate-150 flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-800 tracking-tight mb-4">Doctor Activity Rates</h3>
            
            <div className="space-y-4">
              
              {doctors.map((doc, idx) => {
                const colors = ['bg-[#003d9b]', 'bg-[#00687a]', 'bg-amber-600', 'bg-rose-500', 'bg-slate-600'];
                const pts = [6.2, 4.8, 3.2, 5.0, 4.0];
                const progress = [92, 70, 45, 78, 60];
                return (
                  <div key={doc.id} className="flex gap-4 items-center">
                    <div className="w-10 h-10 rounded-full bg-slate-105 flex-shrink-0 flex items-center justify-center font-mono font-bold text-slate-400 text-xs">
                      DR
                    </div>
                    <div className="flex-grow min-w-0">
                      <div className="flex justify-between items-center">
                        <p className="text-xs font-bold text-slate-700 truncate">{doc.name}</p>
                        <span className="text-xs font-extrabold text-[#003d9b] font-mono">{pts[idx % 5]} pts/hr</span>
                      </div>
                      <div className="w-full bg-slate-100 h-2 rounded-full mt-1 overflow-hidden">
                        <div 
                          className={`${colors[idx % 5]} h-full rounded-full transition-all duration-705`} 
                          style={{ width: `${progress[idx % 5]}%` }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-100 flex justify-between items-center">
            <span className="text-xs text-slate-400 uppercase font-mono">Current Efficiency Score</span>
            <span className="text-sm font-black text-[#003d9b] font-mono">88% (Excellent)</span>
          </div>
        </div>
      </div>

      {/* Row: Active Queue list table and Onboard form */}
      <div className="grid grid-cols-12 gap-6 pt-2">
        
        {/* Active Queue Monitor list table */}
        <div className="col-span-12 xl:col-span-8 bg-white rounded-2xl border border-slate-150 overflow-hidden">
          <header className="p-6 bg-slate-50/50 border-b border-slate-150 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <h3 className="text-base font-bold text-slate-800 tracking-tight">Active Queue Monitor</h3>
              <span className="px-2 py-0.5 bg-[#dae2ff] text-[#003d9b] text-[10px] font-bold font-mono rounded-full">
                {queueData.patients.length} Registered
              </span>
            </div>
          </header>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#f3f3fd] border-b border-slate-100 font-bold text-slate-400 uppercase tracking-widest text-[9px] font-mono">
                <tr>
                  <th className="px-6 py-4">Pat / Token</th>
                  <th className="px-6 py-4">Clinical Case</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Wait Time</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {queueData.patients.slice(0, 5).map((p) => {
                  const isEmerg = p.status === 'Emergency';
                  const isInServ = p.status === 'In Session';
                  return (
                    <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-3 font-semibold text-slate-700">
                        <div className="flex items-center gap-3">
                          <span className={`w-8 h-8 rounded flex items-center justify-center text-[10px] font-black font-mono leading-none ${
                            isEmerg ? 'bg-rose-500 text-white' : isInServ ? 'bg-[#003d9b] text-white' : 'bg-[#e1e2ec] text-slate-600'
                          }`}>
                            {p.tokenNumber}
                          </span>
                          <div>
                            <p className="font-bold text-slate-800 leading-none">{p.name}</p>
                            <p className="text-[10px] text-slate-400 mt-1 font-mono font-light">UID: {p.id.split('-')[1]}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-3 text-slate-500">{p.problem}</td>
                      <td className="px-6 py-3">
                        <span className={`px-2 py-0.5 rounded-full text-[8px] font-extrabold tracking-widest uppercase ${
                          isInServ 
                            ? 'bg-blue-100 text-blue-800 border border-blue-200' 
                            : isEmerg 
                              ? 'bg-rose-100 text-rose-800 border border-rose-200 animate-pulse'
                              : 'bg-slate-100 text-slate-600 border border-slate-200'
                        }`}>
                          {p.status}
                        </span>
                      </td>
                      <td className="px-6 py-3">
                        <div className="w-20 bg-slate-100 h-1 rounded-full overflow-hidden">
                          <div 
                            className={`h-full ${isEmerg ? 'bg-rose-500' : 'bg-[#003d9b]'}`} 
                            style={{ width: `${Math.min(100, Math.max(10, p.waitMinutes * 1.5))}%` }} 
                          />
                        </div>
                        <span className="text-[10px] text-slate-400 mt-1 block font-mono">{p.waitMinutes} mins count</span>
                      </td>
                      <td className="px-6 py-3 text-right">
                        <button 
                          onClick={() => alert(`Operational Overrides triggered for token ${p.tokenNumber}.`)}
                          className="text-[#003d9b] hover:underline font-bold font-mono tracking-wider cursor-pointer"
                        >
                          Override
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Onboard New Practitioner Form Column Matches Image 5 */}
        <div id="practitioner-form" className="col-span-12 xl:col-span-4 bg-white p-6 rounded-2xl border border-slate-150 space-y-4">
          <div className="flex items-center gap-1.5 border-b border-slate-100 pb-3">
            <UserPlus className="w-5 h-5 text-[#003d9b]" />
            <h3 className="text-base font-bold text-slate-800 tracking-tight">Onboard New Practitioner</h3>
          </div>

          <form onSubmit={handleOnboardSub} className="space-y-4">
            
            {/* Full doctor name */}
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono block">Practitioner Name</label>
              <input
                type="text"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-1 focus:ring-[#003d9b] text-sm text-slate-700 font-medium outline-none"
                value={docName}
                onChange={(e) => setDocName(e.target.value)}
                placeholder="Dr. Sarah Varma"
                required
              />
            </div>

            {/* Speciality dropdown selector */}
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono block">Specialization Category</label>
              <select
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-1 focus:ring-[#003d9b] text-sm text-[#003d9b] font-bold outline-none"
                value={specialization}
                onChange={(e) => setSpecialization(e.target.value)}
              >
                <option value="Cardiology">Cardiology (Heart expert)</option>
                <option value="Orthopedics">Orthopedics (Knee & Bone)</option>
                <option value="Pediatrics">Pediatrics (Children care)</option>
                <option value="Dermatology">Dermatology (Skin clinics)</option>
                <option value="General Medicine">General Medicine (Physicians)</option>
              </select>
            </div>

            {/* License Number input */}
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono block">Medical License Identifier</label>
              <input
                type="text"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-1 focus:ring-[#003d9b] text-sm text-slate-700 font-medium outline-none font-mono"
                value={licenseNumber}
                onChange={(e) => setLicenseNumber(e.target.value)}
                placeholder="MD-493821-NY"
                required
              />
            </div>

            {/* Save trigger */}
            <div className="pt-2 flex gap-2">
              <button
                type="submit"
                disabled={onboarding}
                className="flex-grow bg-[#003d9b] hover:bg-[#002f78] text-white font-bold py-2.5 px-4 rounded-xl text-xs shadow-sm flex items-center justify-center gap-1 active:scale-95 transition-all cursor-pointer"
              >
                {onboarding ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Saving...</span>
                  </>
                ) : (
                  <span>Save Practitioner Profile</span>
                )}
              </button>
              
              <button
                type="button"
                onClick={() => {
                  setDocName('');
                  setLicenseNumber('MD-' + Math.floor(100000 + Math.random() * 900000) + '-NY');
                }}
                className="px-4 py-2.5 border border-slate-200 text-slate-600 font-bold rounded-xl text-xs hover:bg-slate-50 cursor-pointer"
              >
                Clear
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Row: Shifts and allocations card list */}
      <div className="bg-white p-6 rounded-2xl border border-slate-150 relative">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 mb-6">
          <div>
            <h3 className="text-base font-bold text-slate-800 tracking-tight">Shift & Slot Allocation Schedules</h3>
            <p className="text-xs text-slate-400 font-light mt-0.5">Automated queue planning algorithms assigned</p>
          </div>
          <span className="text-xs text-emerald-600 font-bold font-mono">● Automated Optimization Engaged</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: 'Morning Shift', hours: '08:00 AM - 12:00 PM', count: 12, fill: 92, low: false },
            { title: 'Afternoon Shift', hours: '01:00 PM - 05:00 PM', count: 15, fill: 75, low: false },
            { title: 'Night Vigil', hours: '08:00 PM - 04:00 AM', count: 4, fill: 18, low: true }
          ].map((shift, idx) => (
            <div key={idx} className="p-4 bg-slate-50 rounded-2xl border border-slate-150 flex flex-col justify-between">
              <div>
                <p className="text-xs font-bold text-slate-800">{shift.title}</p>
                <p className="text-[10px] text-slate-400 font-mono mt-0.5">{shift.hours}</p>
              </div>
              
              <div className="mt-4 flex justify-between items-end">
                <div>
                  <p className="text-xs font-bold text-slate-700">{shift.count} Docs Assigned</p>
                  <p className={`text-[10px] font-bold ${shift.low ? 'text-rose-500' : 'text-[#003d9b]'}`}>
                    {shift.low ? '⚠️ Critical Low Limit' : `${shift.fill}% slots covered`}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button 
          onClick={() => {
            alert("Optimization algorithm re-run triggered successfully. Reserving doc counts for Night Vigil.");
          }}
          className="w-full mt-6 border-2 border-dashed border-slate-205 py-2.5 hover:border-[#003d9b] hover:text-[#003d9b] transition-all text-xs text-slate-400 font-bold rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Cpu className="w-4 h-4 text-slate-300" /> Re-run Automated Optimization Queue Algorithm
        </button>
      </div>
    </div>
  );
}
