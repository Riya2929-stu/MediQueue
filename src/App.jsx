import React, { useState, useEffect } from 'react';
import LoginScreen from './components/LoginScreen.jsx';
import PatientDashboard from './components/PatientDashboard.jsx';
import RegisterForm from './components/RegisterForm.jsx';
import LiveQueueTracker from './components/LiveQueueTracker.jsx';
import DoctorDashboard from './components/DoctorDashboard.jsx';
import AdminDashboard from './components/AdminDashboard.jsx';
import { StethoscopeIcon } from './components/Icons.jsx';
import { 
  Home, 
  UserPlus, 
  Activity, 
  Clipboard, 
  Clock, 
  LogOut, 
  User, 
  Settings, 
  AlertCircle, 
  ChevronRight, 
  Moon, 
  Sun,
  Laptop
} from 'lucide-react';

export default function App() {
  const [user, setUser] = useState({
    name: 'Arjun Mehta',
    email: 'arjun.mehta@gmail.com',
    role: 'patient'
  }); // Starts logged in as patient for smooth direct preview, toggleable
  
  const [view, setView] = useState('dashboard'); // dashboard, register, view-queue, token-view
  const [queueData, setQueueData] = useState({
    patients: [],
    isPaused: false,
    stats: { totalSeenToday: 14, remainingCount: 0, averageSessionTime: 12 }
  });
  const [doctors, setDoctors] = useState([]);
  const [registeredToken, setRegisteredToken] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load initial backend queue resources
  const fetchQueueAndDoctors = async () => {
    try {
      const qRes = await fetch('/api/queue');
      const qData = await qRes.json();
      setQueueData(qData);

      const dRes = await fetch('/api/practitioners');
      const dData = await dRes.json();
      setDoctors(dData);

      setLoading(false);
    } catch (err) {
      console.error('Error fetching resources on App load:', err);
      // Failsafe mock data in case server starting is delayed
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQueueAndDoctors();
    
    // Dynamic refresh every 5 seconds (Real-time update requested by user)
    const interval = setInterval(fetchQueueAndDoctors, 5000);
    return () => clearInterval(interval);
  }, []);

  // Handle Logout
  const handleLogout = () => {
    setUser(null);
    setView('dashboard');
  };

  // Switch role quick-selector for reviewers
  const handleSwitchRole = (role) => {
    let mockUser = { name: 'Arjun Mehta', email: 'arjun.mehta@gmail.com', role: 'patient' };
    if (role === 'doctor') {
      mockUser = { name: 'Dr. Arvind Sharma', email: 'doctor.arvind@mediqueue.com', role: 'doctor' };
    } else if (role === 'admin') {
      mockUser = { name: 'Dr. John Doe', email: 'admin@mediqueue.com', role: 'admin' };
    }
    setUser(mockUser);
    setView('dashboard');
  };

  // Callback on patient booking successful
  const handleRegisterSuccess = (newTicket) => {
    setRegisteredToken(newTicket);
    fetchQueueAndDoctors();
    setView('token-view');
  };

  // Callback on canceling an appointment
  const handleCancelAppointment = async (id) => {
    if (confirm('Are you sure you want to cancel this appointment registration spot?')) {
      try {
        const res = await fetch(`/api/queue/skip/${id}`, { method: 'POST' });
        if (res.ok) {
          alert('Admission spot canceled. Your spot in line is released.');
          setRegisteredToken(null);
          setView('dashboard');
          fetchQueueAndDoctors();
        }
      } catch (err) {
        console.error('Error canceling token:', err);
      }
    }
  };

  // Callback on admin onboarding a doctor
  const handleOnboardDoctor = (newDoc) => {
    setDoctors(prev => [...prev, newDoc]);
    fetchQueueAndDoctors();
  };

  // Reset demo state
  const handleResetDemoQueue = async () => {
    try {
      const res = await fetch('/api/queue/reset', { method: 'POST' });
      if (res.ok) {
        alert('All demo states and queue sequences have successfully recycled back to high-fidelity dashboard presets!');
        setRegisteredToken(null);
        setView('dashboard');
        fetchQueueAndDoctors();
      }
    } catch(err) {
      console.error('Error resetting:', err);
    }
  };

  // Return Login if user is null
  if (!user) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
        <LoginScreen onLogin={(usr) => setUser(usr)} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#faf8ff] flex flex-col md:flex-row text-slate-800 font-sans" id="mediqueue-app-root">
      
      {/* Dynamic Queue Pause Header Warning */}
      {queueData.isPaused && (
        <div className="fixed top-0 inset-x-0 bg-amber-500 text-white py-2 px-4 z-50 text-center text-xs font-bold font-mono uppercase tracking-wider flex items-center justify-center gap-2">
          <AlertCircle className="w-4 h-4 text-white animate-spin" />
          <span>Notice: On-duty physician paused the intake queues. Times may lag correspondingly.</span>
        </div>
      )}

      {/* Main Sidebar Framework */}
      <aside className="w-full md:w-64 bg-[#001f5c] text-white flex flex-col justify-between p-6 flex-shrink-0 md:sticky md:top-0 md:h-screen shadow-2xl z-20">
        <div className="space-y-8">
          
          {/* Main Logo Branding Header */}
          <div className="flex items-center gap-3">
            <StethoscopeIcon className="w-8 h-8 text-[#6ae1ff]" />
            <div>
              <h1 className="text-xl font-bold tracking-tight">MediQueue</h1>
              <p className="text-[9px] text-sky-200 uppercase tracking-widest font-mono">Hospital Queue SaaS</p>
            </div>
          </div>

          {/* Connected User Profile status tag */}
          <div className="bg-white/5 rounded-2xl p-4 flex gap-3 items-center border border-white/5 relative overflow-hidden">
            <div className="w-10 h-10 rounded-full bg-sky-200/10 flex items-center justify-center font-bold font-mono text-sky-300">
              {user.name.split(' ').map(n=>n[0]).join('')}
            </div>
            
            <div className="min-w-0">
              <p className="text-xs font-bold leading-none truncate text-white">{user.name}</p>
              <p className="text-[9px] text-[#ade1ff] font-mono leading-none mt-1 uppercase tracking-wider">{user.role}</p>
              <p className="text-[10px] text-sky-200/55 truncate font-light mt-0.5">{user.email}</p>
            </div>
          </div>

          {/* Dynamic Navigation Menu Items */}
          <nav className="space-y-1">
            
            {/* Nav Menu for Patients */}
            {user.role === 'patient' && (
              <>
                <button
                  onClick={() => setView('dashboard')}
                  className={`w-full text-left font-semibold text-sm px-4 py-3 rounded-xl flex items-center gap-3 transition-all cursor-pointer ${
                    view === 'dashboard' ? 'bg-[#003d9b] text-white shadow-md' : 'text-sky-100/70 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Home className="w-4 h-4" />
                  <span>Portal Landing</span>
                </button>

                <button
                  onClick={() => setView('register')}
                  className={`w-full text-left font-semibold text-sm px-4 py-3 rounded-xl flex items-center gap-3 transition-all cursor-pointer ${
                    view === 'register' ? 'bg-[#003d9b] text-white shadow-md' : 'text-sky-100/70 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Book Consultation</span>
                </button>

                <button
                  onClick={() => setView('token-view')}
                  className={`w-full text-left font-semibold text-sm px-4 py-3 rounded-xl flex items-center gap-3 transition-all cursor-pointer ${
                    view === 'token-view' ? 'bg-[#003d9b] text-white shadow-md' : 'text-sky-100/70 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Clock className="w-4 h-4" />
                  <span>Live Queue Status</span>
                </button>
              </>
            )}

            {/* Nav Menu for Doctors */}
            {user.role === 'doctor' && (
              <button
                onClick={() => setView('dashboard')}
                className={`w-full text-left font-semibold text-sm px-4 py-3 rounded-xl flex items-center gap-3 transition-all cursor-pointer ${
                  view === 'dashboard' ? 'bg-[#003d9b] text-white shadow-md' : 'text-sky-100/70 hover:text-white hover:bg-white/5'
                }`}
              >
                <Activity className="w-4 h-4" />
                <span>Doctor Workspace</span>
              </button>
            )}

            {/* Nav Menu for Admins */}
            {user.role === 'admin' && (
              <button
                onClick={() => setView('dashboard')}
                className={`w-full text-left font-semibold text-sm px-4 py-3 rounded-xl flex items-center gap-3 transition-all cursor-pointer ${
                  view === 'dashboard' ? 'bg-[#003d9b] text-white shadow-md' : 'text-sky-100/70 hover:text-white hover:bg-white/5'
                }`}
              >
                <Home className="w-4 h-4" />
                <span>Command Control</span>
              </button>
            )}
          </nav>
        </div>

        {/* Bottom Sidebar segment: Role triggers and Quit buttons */}
        <div className="space-y-4 pt-6 border-t border-white/10">
          
          {/* Quick-Access Dev role jumper */}
          <div className="space-y-1 bg-white/5 p-3 rounded-xl border border-white/5">
            <p className="text-[8px] font-bold text-sky-200/50 uppercase tracking-widest font-mono">Demo Role Jumper</p>
            <div className="grid grid-cols-3 gap-1">
              <button
                onClick={() => handleSwitchRole('patient')}
                className={`py-1 text-[9px] font-black rounded text-center transition-colors cursor-pointer uppercase ${
                  user.role === 'patient' ? 'bg-[#6ae1ff] text-[#001f5c]' : 'bg-white/5 text-white hover:bg-white/10'
                }`}
                title="Log as Patient Arjun"
              >
                Pat
              </button>
              <button
                onClick={() => handleSwitchRole('doctor')}
                className={`py-1 text-[9px] font-black rounded text-center transition-colors cursor-pointer uppercase ${
                  user.role === 'doctor' ? 'bg-[#003d9b] text-white' : 'bg-white/5 text-white hover:bg-white/10'
                }`}
                title="Log as Doctor Sharma"
              >
                Doc
              </button>
              <button
                onClick={() => handleSwitchRole('admin')}
                className={`py-1 text-[9px] font-black rounded text-center transition-colors cursor-pointer uppercase ${
                  user.role === 'admin' ? 'bg-[#6ae1ff] text-[#001f5c]' : 'bg-white/5 text-white hover:bg-white/10'
                }`}
                title="Log as Admin John"
              >
                Adm
              </button>
            </div>
          </div>

          {/* System exit operation */}
          <button
            onClick={handleLogout}
            className="w-full text-left font-semibold text-xs px-4 py-2.5 hover:bg-rose-500/10 text-rose-300 hover:text-rose-200 rounded-xl flex items-center gap-2 cursor-pointer transition-all"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out Workspace</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className={`flex-1 p-6 md:p-8 overflow-y-auto ${queueData.isPaused ? 'pt-16' : ''}`}>
        
        {loading ? (
          <div className="h-96 flex flex-col items-center justify-center space-y-4">
            <div className="w-12 h-12 rounded-full border-t-2 border-[#003d9b] animate-spin" />
            <p className="text-xs text-slate-400 font-mono">Configuring Smart MediQueue engine assets...</p>
          </div>
        ) : (
          <div className="max-w-[1200px] mx-auto">
            {user.role === 'patient' && (
              <>
                {view === 'dashboard' && (
                  <PatientDashboard 
                    queueData={queueData} 
                    onNavigate={(v) => setView(v)} 
                    onReset={handleResetDemoQueue}
                  />
                )}
                {view === 'register' && (
                  <RegisterForm 
                    onRegisterSuccess={handleRegisterSuccess} 
                    doctors={doctors}
                  />
                )}
                {view === 'token-view' && (
                  <LiveQueueTracker 
                    registeredToken={registeredToken} 
                    queueData={queueData} 
                    onNavigate={(v) => setView(v)}
                    onCancelAppointment={handleCancelAppointment}
                  />
                )}
              </>
            )}

            {user.role === 'doctor' && (
              <DoctorDashboard 
                queueData={queueData} 
                onUpdateQueue={fetchQueueAndDoctors}
              />
            )}

            {user.role === 'admin' && (
              <AdminDashboard 
                queueData={queueData} 
                doctors={doctors} 
                onOnboardDoctor={handleOnboardDoctor}
              />
            )}
          </div>
        )}
      </main>
    </div>
  );
}
