import React, { useState } from 'react';
import { MedicalServicesIcon, StethoscopeIcon, AdminIcon } from './Icons.jsx';
import { Eye, EyeOff, Mail, Lock, User, CheckCircle } from 'lucide-react';

export default function LoginScreen({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('doctor@mediqueue.com');
  const [password, setPassword] = useState('••••••••');
  const [name, setName] = useState('');
  const [role, setRole] = useState('patient'); // patient, doctor, admin
  const [showPassword, setShowPassword] = useState(false);
  const [showToast, setShowToast] = useState(false);

  // Set default credentials on role select to assist easy demo clicking
  const handleRoleChange = (selectedRole) => {
    setRole(selectedRole);
    if (selectedRole === 'patient') {
      setEmail('arjun.mehta@gmail.com');
    } else if (selectedRole === 'doctor') {
      setEmail('doctor.arvind@mediqueue.com');
    } else {
      setEmail('john.doe@mediqueue.com');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
      onLogin({
        name: role === 'patient' ? (name || 'Arjun Mehta') : role === 'doctor' ? 'Dr. Arvind Sharma' : 'Dr. John Doe',
        email,
        role
      });
    }, 1200);
  };

  return (
    <div className="w-full max-w-[1200px] min-h-[700px] flex overflow-hidden rounded-none md:rounded-xl shadow-[0px_4px_24px_rgba(0,0,0,0.06)] bg-[#ffffff]" id="medi-auth-container">
      {/* Left Pane: Visual/Branding (Hidden on mobile) */}
      <section className="hidden lg:flex lg:w-1/2 relative bg-[#003d9b] overflow-hidden p-12 flex-col justify-between text-white z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-[#003d9b]/70 to-[#002e75]/95 z-0" />
        
        {/* Abstract shape decoration */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-blue-400/10 rounded-full blur-3xl z-0" />
        <div className="absolute -bottom-10 -left-10 w-96 h-96 bg-sky-200/5 rounded-full blur-2xl z-0" />

        <div className="relative z-10 flex items-center gap-3">
          <StethoscopeIcon className="w-8 h-8 text-sky-400" />
          <h1 className="text-2xl font-bold tracking-tight">MediQueue</h1>
        </div>

        <div className="relative z-10 space-y-6 my-auto pt-16">
          <h2 className="text-5xl font-extrabold leading-tight tracking-tight">
            Healthcare Excellence, <br />
            <span className="text-[#6ae1ff]">Simplified.</span>
          </h2>
          <p className="text-lg opacity-95 max-w-[440px] font-light leading-relaxed">
            Manage patient flows, reduce wait times, and enhance clinic efficiency with our state-of-the-art queue management system.
          </p>
          
          <div className="pt-8 flex gap-12 border-t border-white/10">
            <div className="flex flex-col">
              <span className="text-3xl font-bold font-mono">2k+</span>
              <span className="text-xs text-sky-200 opacity-80 uppercase tracking-widest mt-1">Hospitals Joined</span>
            </div>
            <div className="flex flex-col">
              <span className="text-3xl font-bold font-mono">99.9%</span>
              <span className="text-xs text-sky-200 opacity-80 uppercase tracking-widest mt-1">Uptime Reliability</span>
            </div>
          </div>
        </div>

        <div className="relative z-10 text-xs text-sky-200/60 font-light font-mono">
          © 2026 MediQueue Systems. All rights reserved.
        </div>
      </section>

      {/* Right Pane: Authentication Form */}
      <section className="w-full lg:w-1/2 flex flex-col items-center justify-center p-8 bg-[#faf8ff] relative">
        <div className="w-full max-w-[400px]">
          
          {/* Mobile Branding */}
          <div className="lg:hidden flex items-center gap-2 mb-8 justify-center">
            <StethoscopeIcon className="w-8 h-8 text-[#003d9b]" />
            <span className="text-2xl font-bold text-[#003d9b]">MediQueue</span>
          </div>

          <div className="text-center mb-6">
            <h3 className="text-3xl font-bold text-slate-800 tracking-tight" id="form-title">
              {isLogin ? 'Welcome Back' : 'Join MediQueue'}
            </h3>
            <p className="text-sm text-slate-500 mt-1" id="form-subtitle">
              {isLogin ? 'Please enter your details to sign in' : 'Start optimizing your clinic experience'}
            </p>
          </div>

          {/* Form Toggle buttons */}
          <div className="flex p-1 bg-slate-200/70 rounded-xl mb-6">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-2 font-medium text-sm rounded-lg transition-all duration-200 ${
                isLogin
                  ? 'bg-white text-[#003d9b] shadow-sm'
                  : 'text-slate-600 hover:text-slate-800'
              }`}
              id="toggle-login"
            >
              Login
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-2 font-medium text-sm rounded-lg transition-all duration-200 ${
                !isLogin
                  ? 'bg-white text-[#003d9b] shadow-sm'
                  : 'text-slate-600 hover:text-slate-800'
              }`}
              id="toggle-signup"
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" id="auth-form">
            
            {/* Full Name Field (Sign Up Only) */}
            {!isLogin && (
              <div className="transition-all duration-300">
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1" htmlFor="name">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                  <input
                    className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#003d9b]/20 focus:border-[#003d9b] transition-all text-sm outline-none text-slate-800"
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    type="text"
                    required
                  />
                </div>
              </div>
            )}

            {/* Email Field */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1" htmlFor="email">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#003d9b]/20 focus:border-[#003d9b] transition-all text-sm outline-none text-slate-800"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="doctor@mediqueue.com"
                  type="email"
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider" htmlFor="password">
                  Password
                </label>
                <a className="text-xs text-[#003d9b] hover:underline" href="#forgot" onClick={(e) => e.preventDefault()}>
                  Forgot password?
                </a>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  className="w-full pl-10 pr-10 py-2.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#003d9b]/20 focus:border-[#003d9b] transition-all text-sm outline-none text-slate-800"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  type={showPassword ? 'text' : 'password'}
                  required
                />
                <button
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Role Selector Card Layout (Highly polished per mockup) */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                I am a...
              </label>
              <div className="grid grid-cols-3 gap-2">
                <label className="cursor-pointer">
                  <input
                    checked={role === 'patient'}
                    onChange={() => handleRoleChange('patient')}
                    className="sr-only peer"
                    name="role"
                    type="radio"
                    value="patient"
                  />
                  <div className="flex flex-col items-center justify-center p-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 peer-checked:border-[#003d9b] peer-checked:bg-[#dae2ff] peer-checked:text-[#003d9b] transition-all shadow-sm">
                    <User className="w-5 h-5 mb-1" />
                    <span className="text-[11px] font-bold uppercase tracking-wider">Patient</span>
                  </div>
                </label>

                <label className="cursor-pointer">
                  <input
                    checked={role === 'doctor'}
                    onChange={() => handleRoleChange('doctor')}
                    className="sr-only peer"
                    name="role"
                    type="radio"
                    value="doctor"
                  />
                  <div className="flex flex-col items-center justify-center p-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 peer-checked:border-[#003d9b] peer-checked:bg-[#dae2ff] peer-checked:text-[#003d9b] transition-all shadow-sm">
                    <StethoscopeIcon className="w-5 h-5 mb-1 text-inherit" />
                    <span className="text-[11px] font-bold uppercase tracking-wider">Doctor</span>
                  </div>
                </label>

                <label className="cursor-pointer">
                  <input
                    checked={role === 'admin'}
                    onChange={() => handleRoleChange('admin')}
                    className="sr-only peer"
                    name="role"
                    type="radio"
                    value="admin"
                  />
                  <div className="flex flex-col items-center justify-center p-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 peer-checked:border-[#003d9b] peer-checked:bg-[#dae2ff] peer-checked:text-[#003d9b] transition-all shadow-sm">
                    <AdminIcon className="w-5 h-5 mb-1 text-inherit" />
                    <span className="text-[11px] font-bold uppercase tracking-wider">Admin</span>
                  </div>
                </label>
              </div>
            </div>

            {/* CTA Button */}
            <button
              className="w-full py-3 bg-[#003d9b] text-white font-semibold rounded-xl shadow-md hover:bg-[#002f78] active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer mt-2"
              type="submit"
            >
              <span>{isLogin ? 'Sign In' : 'Create Account'}</span>
              <span className="font-bold">→</span>
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-xs text-slate-500 leading-relaxed font-light">
              By continuing, you agree to our{' '}
              <a className="text-[#003d9b] hover:underline font-medium" href="#terms" onClick={(e) => e.preventDefault()}>Terms of Service</a>
              {' '}and{' '}
              <a className="text-[#003d9b] hover:underline font-medium" href="#privacy" onClick={(e) => e.preventDefault()}>Privacy Policy</a>.
            </p>
          </div>
        </div>

        {/* Toast Notification */}
        <div
          className={`fixed bottom-6 right-6 bg-slate-900 border border-slate-800 px-6 py-4 rounded-xl shadow-2xl flex items-center gap-4 transition-all duration-500 z-50 ${
            showToast ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0 pointer-events-none'
          }`}
          id="toast"
        >
          <div className="w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400">
            <CheckCircle className="w-5 h-5" />
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Authentication Successful</p>
            <p className="text-xs text-slate-400 mt-0.5">Redirecting to your customized workspace...</p>
          </div>
        </div>
      </section>
    </div>
  );
}
