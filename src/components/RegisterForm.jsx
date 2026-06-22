import React, { useState, useEffect } from 'react';
import { User, Activity, AlertTriangle, Calendar, Info, Clock, DollarSign, Star, Briefcase, Users, Check, ChevronLeft, ArrowRight, Loader2 } from 'lucide-react';

export default function RegisterForm({ onRegisterSuccess, doctors }) {
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);

  // Core Form State
  const [name, setName] = useState('Arjun Mehta');
  const [age, setAge] = useState('38');
  const [problem, setProblem] = useState('Cardiology'); // Cardiology, Orthopedics, Pediatrics, Dermatology, General Medicine
  const [bloodGroup, setBloodGroup] = useState('O+');
  const [reason, setReason] = useState('Routine checkup for heart rate monitor setup');

  // Multi-step selection states
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [selectedDate, setSelectedDate] = useState('Oct 08, 2026');
  const [selectedSlot, setSelectedSlot] = useState('02:30 PM');
  const [priority, setPriority] = useState('Normal'); // Normal, Emergency

  // Update Doctor list based on chosen "Problem"
  const filteredDoctors = doctors.filter(
    (doc) => doc.specialization.toLowerCase() === problem.toLowerCase()
  );

  // Auto-set first doctor if problem changes
  useEffect(() => {
    if (filteredDoctors.length > 0) {
      setSelectedDoctor(filteredDoctors[0]);
    } else {
      setSelectedDoctor(doctors[0]);
    }
  }, [problem, doctors]);

  const handleNextStep = () => {
    if (step === 1 && (!name || !age || !problem)) {
      alert('Please fill out all the primary details (Name, Age, and Specialization problem).');
      return;
    }
    setStep(prev => Math.min(prev + 1, 4));
  };

  const handlePrevStep = () => {
    setStep(prev => Math.max(prev - 1, 1));
  };

  const calculateFees = () => {
    const baseFee = selectedDoctor ? selectedDoctor.fee : 1000;
    return priority === 'Emergency' ? baseFee + 800 : baseFee;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    
    const registrationPayload = {
      name,
      age: parseInt(age) || 30,
      problem,
      doctorName: selectedDoctor ? selectedDoctor.name : 'Dr. Arvind Sharma',
      reason,
      priority,
      timeSlot: selectedSlot,
      bloodGroup
    };

    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(registrationPayload)
      });
      const data = await res.json();
      if (res.ok) {
        onRegisterSuccess(data);
      } else {
        alert(data.error || 'Server registration failed. Please check fields.');
      }
    } catch (err) {
      console.error('Error submitting patient registration:', err);
      alert('Network error registering patient.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white p-6 md:p-8 rounded-3xl border border-slate-150 shadow-[0_2px_12px_rgba(0,0,0,0.02)] space-y-8 animate-in fade-in duration-300">
      
      {/* Header and Step Indicators */}
      <div>
        <h2 className="text-2xl font-black text-[#003d9b] tracking-tight">Register New Queue Patient</h2>
        <p className="text-slate-400 font-light mt-1">Please provide accurate health inputs to configure your smart queue token.</p>
        
        {/* Progress tracker steps bar */}
        <div className="flex items-center justify-between border-b border-slate-100 mt-6 overflow-x-auto whitespace-nowrap scrollbar-none pb-1">
          {[
            { num: 1, label: '1. Primary Forms' },
            { num: 2, label: '2. Select Slot' },
            { num: 3, label: '3. Queue Priority' },
            { num: 4, label: '4. Summary' }
          ].map((s) => (
            <button
              key={s.num}
              onClick={() => {
                if (s.num < step || (s.num > step && name && age)) {
                  setStep(s.num);
                }
              }}
              className={`px-4 py-2 font-bold text-xs tracking-wider uppercase border-b-2 transition-all ${
                step === s.num
                  ? 'border-[#003d9b] text-[#003d9b]'
                  : 'border-transparent text-slate-400 hover:text-slate-600'
              }`}
            >
              {s.num}. {s.label.split('. ')[1]}
            </button>
          ))}
        </div>
      </div>

      {/* CORE Form Wrapper */}
      <form onSubmit={handleSubmit}>
        
        {/* STEP 1: Basic Clinical Registers */}
        {step === 1 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl flex items-start gap-3">
              <Info className="w-5 h-5 text-[#003d9b] mt-0.5 flex-shrink-0" />
              <p className="text-xs text-slate-500 leading-relaxed font-light">
                Mediqueue dynamically calculates waiting sequences. Choose the correct Medical Problem specialization to assign the optimized general physician or expert consultant in that category.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Patient Name form property */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-widest block" htmlFor="patient-name">
                  Patient Full Name <span className="text-rose-50/100 text-rose-500">*</span>
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                  <input
                    id="patient-name"
                    type="text"
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#003d9b]/25 outline-none font-medium text-slate-700 text-sm"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
              </div>

              {/* Patient Age form property */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-widest block" htmlFor="patient-age">
                  Age <span className="text-rose-500">*</span>
                </label>
                <input
                  id="patient-age"
                  type="number"
                  min="1"
                  max="120"
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#003d9b]/25 outline-none font-medium text-slate-700 text-sm"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  required
                />
              </div>

              {/* Problem Specialization Selector Dropdown (Required) */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-widest block" htmlFor="patient-problem">
                  Clinical Problem Category <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <Activity className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                  <select
                    id="patient-problem"
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#003d9b]/25 outline-none font-semibold text-slate-700 text-sm appearance-none"
                    value={problem}
                    onChange={(e) => setProblem(e.target.value)}
                  >
                    <option value="Cardiology">Cardiology (Heart Issues)</option>
                    <option value="Orthopedics">Orthopedics (Bones & Joint)</option>
                    <option value="Pediatrics">Pediatrics (Children specialist)</option>
                    <option value="Dermatology">Dermatology (Skin & Allergies)</option>
                    <option value="General Medicine">General Medicine (Physician)</option>
                  </select>
                </div>
              </div>

              {/* Blood Group select */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-widest block" htmlFor="blood-group">
                  Blood Group (Optional)
                </label>
                <select
                  id="blood-group"
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#003d9b]/25 outline-none font-semibold text-slate-700 text-sm appearance-none"
                  value={bloodGroup}
                  onChange={(e) => setBloodGroup(e.target.value)}
                >
                  <option value="O+">O+</option>
                  <option value="A+">A+</option>
                  <option value="B+">B+</option>
                  <option value="AB+">AB+</option>
                  <option value="O-">O-</option>
                  <option value="A-">A-</option>
                </select>
              </div>
            </div>

            {/* Symptoms Description */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-widest block" htmlFor="reason">
                Underlying Symptoms / Reason for Consultation
              </label>
              <textarea
                id="reason"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#003d9b]/25 outline-none text-slate-700 text-sm"
                rows="3"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Briefly describe palpitations, chest soreness, or bone joints stiffness."
              />
            </div>

            {/* Doctor recommendation section */}
            <div className="space-y-4 pt-4 border-t border-slate-100">
              <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider">Available Doctors in {problem}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredDoctors.map((doc) => (
                  <div
                    key={doc.id}
                    onClick={() => setSelectedDoctor(doc)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer flex gap-4 ${
                      selectedDoctor?.id === doc.id
                        ? 'border-[#003d9b] bg-[#dae2ff]/20 shadow-sm'
                        : 'border-slate-200 hover:border-slate-350 bg-white'
                    }`}
                  >
                    {/* Placeholder doctor headshots resembling upscale clinic */}
                    <div className="w-16 h-16 rounded-xl bg-slate-100 flex-shrink-0 flex items-center justify-center font-mono font-bold text-slate-400">
                      DR
                    </div>
                    <div>
                      <div className="flex items-center gap-1">
                        <h4 className="font-bold text-slate-800 text-sm">{doc.name}</h4>
                        <span className="flex items-center text-xs text-amber-500 font-mono gap-0.5 ml-1">
                          <Star className="w-3 h-3 fill-amber-500" />
                          {doc.rating}
                        </span>
                      </div>
                      <p className="text-xs text-[#003d9b] font-medium leading-none mt-1">{doc.specialization}</p>
                      
                      <div className="flex gap-4 mt-2 text-[11px] text-slate-400 leading-none">
                        <span className="flex items-center gap-1">
                          <Briefcase className="w-3 h-3" /> {doc.exp}
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="w-3 h-3" /> {doc.patients}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Continue */}
            <div className="flex justify-end pt-4">
              <button
                type="button"
                onClick={handleNextStep}
                className="bg-[#003d9b] text-white font-bold py-2.5 px-6 rounded-xl hover:bg-[#002f78] active:scale-95 transition-all text-sm flex items-center gap-1 cursor-pointer"
              >
                <span>Continue Select Slot</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: Slots Grid Calendar */}
        {step === 2 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Calendar list */}
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                <h4 className="text-sm font-bold text-slate-700 uppercase tracking-wider mb-4">Select Date</h4>
                <div className="grid grid-cols-7 gap-1 text-center mb-4">
                  {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, idx) => (
                    <div key={idx} className="text-[10px] font-bold text-slate-400 py-1">{day}</div>
                  ))}
                  
                  {/* Faux Calendar items */}
                  {Array.from({ length: 14 }).map((_, idx) => {
                    const dayNum = idx + 1;
                    const dateString = `Oct ${String(dayNum).padStart(2, '0')}, 2026`;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setSelectedDate(dateString)}
                        className={`p-2 text-xs font-mono rounded-lg font-bold ${
                          selectedDate === dateString
                            ? 'bg-[#003d9b] text-white'
                            : 'hover:bg-slate-200 text-slate-600'
                        }`}
                      >
                        {dayNum}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Time Slots layout */}
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 flex flex-col justify-between">
                <div>
                  <h4 className="text-sm font-bold text-slate-700 uppercase tracking-wider mb-4">Available Slots</h4>
                  
                  <div className="space-y-4">
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 font-mono">Morning Slots</p>
                      <div className="grid grid-cols-3 gap-2">
                        {['09:00 AM', '10:00 AM', '11:00 AM'].map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setSelectedSlot(slot)}
                            className={`p-2 text-xs rounded-xl border font-bold transition-all ${
                              selectedSlot === slot
                                ? 'border-[#003d9b] bg-[#dae2ff] text-[#003d9b]'
                                : 'border-slate-200 hover:border-slate-400 hover:bg-white text-slate-600'
                            }`}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 font-mono">Afternoon Slots</p>
                      <div className="grid grid-cols-3 gap-2">
                        {['02:30 PM', '04:00 PM', '05:30 PM'].map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setSelectedSlot(slot)}
                            className={`p-2 text-xs rounded-xl border font-bold transition-all ${
                              selectedSlot === slot
                                ? 'border-[#003d9b] bg-[#dae2ff] text-[#003d9b]'
                                : 'border-slate-200 hover:border-slate-400 hover:bg-white text-slate-1000'
                            }`}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-4 flex items-center gap-2 text-xs text-slate-400">
                  <Clock className="w-4 h-4 text-[#003d9b] flex-shrink-0" />
                  <span>Appointments are estimated waitlisted slots. Waiting times update live.</span>
                </div>
              </div>
            </div>

            {/* Back / Continue triggers */}
            <div className="flex justify-between items-center pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={handlePrevStep}
                className="px-4 py-2 border border-slate-200 text-slate-600 font-bold rounded-xl text-sm hover:bg-slate-50 flex items-center gap-1 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
              
              <button
                type="button"
                onClick={handleNextStep}
                className="bg-[#003d9b] text-white font-bold py-2.5 px-6 rounded-xl hover:bg-[#002f78] active:scale-95 transition-all text-sm flex items-center gap-1 cursor-pointer"
              >
                <span>Continue Priority</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Priority Selector Emergency vs Normal */}
        {step === 3 && (
          <div className="max-w-xl mx-auto space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
            <h4 className="text-lg font-bold text-slate-800 text-center tracking-tight">Set Appointment Queue Priority</h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Normal Queue option */}
              <div
                onClick={() => setPriority('Normal')}
                className={`p-6 rounded-2xl border-2 transition-all cursor-pointer flex flex-col items-center gap-3 text-center group ${
                  priority === 'Normal'
                    ? 'border-[#003d9b] bg-[#dae2ff]/10'
                    : 'border-slate-200 hover:border-slate-350 bg-white'
                }`}
              >
                <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center transition-transform group-hover:scale-105">
                  <Clock className="w-6 h-6 text-[#003d9b]" />
                </div>
                <div>
                  <span className="font-extrabold text-slate-800 block text-sm">Normal Admission</span>
                  <p className="text-[11px] text-slate-400 font-light mt-1">Standard queueing sequentially based on timeline appointment.</p>
                </div>
              </div>

              {/* Emergency Priority option */}
              <div
                onClick={() => setPriority('Emergency')}
                className={`p-6 rounded-2xl border-2 transition-all cursor-pointer flex flex-col items-center gap-3 text-center group relative overflow-hidden ${
                  priority === 'Emergency'
                    ? 'border-rose-500 bg-rose-50/10'
                    : 'border-slate-200 hover:border-slate-350 bg-white'
                }`}
              >
                <div className="absolute top-2 right-2 px-2 py-0.5 bg-rose-500 text-white text-[8px] font-bold rounded-full tracking-wider">RECOMMENDED FOR CARE</div>
                <div className="w-12 h-12 rounded-full bg-slate-100 text-rose-500 flex items-center justify-center transition-transform group-hover:scale-105">
                  <AlertTriangle className="w-6 h-6 text-rose-500 animate-bounce" />
                </div>
                <div>
                  <span className="font-extrabold text-rose-600 block text-sm">Emergency Fast-track</span>
                  <p className="text-[11px] text-slate-400 font-light mt-1">Priority bypass queue placement. (Addl. setup applies)</p>
                </div>
              </div>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl flex items-start gap-3">
              <Info className="w-5 h-5 text-slate-500 flex-shrink-0 mt-0.5" />
              <p className="text-xs text-slate-500 leading-relaxed font-light">
                Choosing Emergency triggers visual alarms on the on-duty Doctor Dashboard to prioritize immediate intakes. Wait times are typically reduced up to 60%.
              </p>
            </div>

            {/* CTA Trigger navigation */}
            <div className="flex justify-between items-center pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={handlePrevStep}
                className="px-4 py-2 border border-slate-200 text-slate-600 font-bold rounded-xl text-sm hover:bg-slate-50 flex items-center gap-1 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
              
              <button
                type="button"
                onClick={handleNextStep}
                className="bg-[#003d9b] text-white font-bold py-2.5 px-6 rounded-xl hover:bg-[#002f78] active:scale-95 transition-all text-sm flex items-center gap-1 cursor-pointer"
              >
                <span>Review booking</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: Review Summary booking */}
        {step === 4 && (
          <div className="max-w-2xl mx-auto space-y-6 animate-in zoom-in-95 duration-300">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-[#dae2ff] text-[#003d9b] rounded-full mb-3">
                <Check className="w-6 h-6 border-2 border-transparent" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 tracking-tight">Appointment Intake Sheet</h3>
              <p className="text-xs text-slate-400 font-light mt-1 mb-4">Verify clinical fields before generating ticket</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-y border-slate-100 py-6">
              
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">Assigned Practitioner</p>
                <p className="text-sm font-bold text-slate-800">{selectedDoctor ? selectedDoctor.name : 'Dr. Arvind Sharma'}</p>
                <p className="text-xs text-[#003d9b] font-medium leading-none mt-1">{selectedDoctor ? selectedDoctor.specialization : 'Cardiology'}</p>
              </div>

              <div className="space-y-1">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">Registration Patient</p>
                <p className="text-sm font-bold text-slate-800">{name}</p>
                <p className="text-xs text-slate-400 leading-none mt-1 font-mono">Age: {age} | Group: {bloodGroup}</p>
              </div>

              <div className="space-y-1">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">Date Schedule</p>
                <p className="text-sm font-bold text-slate-800">{selectedDate}</p>
                <p className="text-xs text-[#003d9b] font-semibold leading-none mt-1">{selectedSlot}</p>
              </div>

              <div className="space-y-1">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">Admission Priority</p>
                <p className={`text-sm font-bold flex items-center gap-1 ${
                  priority === 'Emergency' ? 'text-rose-500' : 'text-slate-800'
                }`}>
                  {priority === 'Normal' ? 'Normal Waitlist' : '⚠️ Emergency Bypass'}
                </p>
              </div>
            </div>

            <div className="flex justify-between items-center p-4 bg-slate-50 border border-slate-100 rounded-xl">
              <span className="text-sm font-bold text-slate-700">Admission Fee Estimate</span>
              <span className="text-xl font-extrabold text-[#003d9b] font-mono">₹{calculateFees().toLocaleString()}</span>
            </div>

            {/* Form submit footer */}
            <div className="flex justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={handlePrevStep}
                className="px-5 py-2.5 border border-slate-200 text-slate-600 font-bold rounded-xl text-sm hover:bg-slate-50 flex items-center gap-1 cursor-pointer"
              >
                <span>Edit entries</span>
              </button>
              
              <button
                type="submit"
                disabled={submitting}
                className="flex-grow bg-[#003d9b] text-white font-bold py-2.5 px-6 rounded-xl hover:bg-[#002f78] active:scale-95 transition-all text-sm flex items-center justify-center gap-1 cursor-pointer"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Adding Patient...</span>
                  </>
                ) : (
                  <span>Submit Ticket & Create Token</span>
                )}
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
