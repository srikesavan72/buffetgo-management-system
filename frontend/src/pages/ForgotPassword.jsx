import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import { Button } from '../components/UI/ProfessionalComponents';
import { Utensils, Mail, ArrowRight, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';

const DarkInput = ({ label, error, icon, className = '', ...props }) => (
  <div className="space-y-1.5 w-full text-left">
    {label && <label className="text-sm font-semibold text-stone-300 ml-1">{label}</label>}
    <div className="relative">
      {icon && <div className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-500">{icon}</div>}
      <input
        {...props}
        className={`
          flex h-12 w-full rounded-xl border border-stone-700 bg-stone-800 px-4 py-2 text-sm text-stone-100
          placeholder:text-stone-500 focus:outline-none focus:ring-2 focus:ring-brand-500/40 focus:border-brand-500
          disabled:cursor-not-allowed disabled:opacity-50 transition-all font-medium
          ${icon ? 'pl-10' : ''}
          ${error ? 'border-red-500 focus:ring-red-500/30' : ''}
          ${className}
        `}
      />
    </div>
    {error && <p className="text-xs text-red-400 ml-1 mt-1">{error}</p>}
  </div>
);

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [resetUrl, setResetUrl] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post('/auth/forgot-password', { email });
      toast.success('Reset link generated!');
      setResetUrl(data.resetUrl);
      setSubmitted(true);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Email not found. Check the address is registered.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-stone-950 p-4 relative overflow-hidden text-left">
      <div className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-[35rem] h-[35rem] bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 translate-x-1/3 translate-y-1/3 w-[35rem] h-[35rem] bg-brand-700/5 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-md relative z-10 animate-in fade-in zoom-in-95 duration-500">
        <div className="flex flex-col items-center mb-8 text-center">
          <div className="w-14 h-14 bg-gradient-to-br from-brand-400 to-brand-650 rounded-2xl flex items-center justify-center shadow-xl shadow-brand-500/20 mb-4 border border-brand-300/20">
            <Utensils className="text-white w-6 h-6" />
          </div>
          <h1 className="text-3xl font-black text-stone-100 tracking-tight uppercase">Forgot Password?</h1>
          <p className="text-stone-400 mt-2 text-sm font-medium">Enter your email and we'll send a reset link.</p>
        </div>

        <div className="p-8 rounded-2xl bg-stone-900 border border-stone-800 shadow-2xl shadow-black/40">
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-5">
              <DarkInput
                label="Registered Email"
                type="email"
                placeholder="name@restaurant.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                icon={<Mail className="w-4 h-4" />}
                required
              />
              <Button
                type="submit"
                className="w-full h-12 cursor-pointer"
                disabled={loading}
              >
                {loading ? 'Sending...' : (
                  <span className="flex items-center justify-center font-bold">
                    Send Reset Link <ArrowRight className="w-4 h-4 ml-2" />
                  </span>
                )}
              </Button>
            </form>
          ) : (
            <div className="space-y-5">
              <div className="flex flex-col items-center text-center space-y-3">
                <div className="w-14 h-14 bg-emerald-900/40 rounded-full flex items-center justify-center text-emerald-400 border border-emerald-700/40">
                  <Mail className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-stone-100">Reset Link Ready</h3>
                <p className="text-stone-400 text-sm font-medium leading-relaxed">
                  A password reset link was generated for <br />
                  <span className="font-bold text-stone-200">{email}</span>
                </p>
              </div>

              <a
                href={resetUrl}
                className="flex items-center justify-center w-full h-12 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-xl transition-all duration-200 shadow-lg shadow-brand-500/20 active:scale-95 text-sm"
              >
                <ArrowRight className="w-4 h-4 mr-2" /> Reset Password Now
              </a>

              <p className="text-xs text-center text-stone-500 font-bold uppercase tracking-wider">
                Link expires in 30 minutes.
              </p>

              <button
                type="button"
                onClick={() => { setSubmitted(false); setResetUrl(''); }}
                className="w-full h-11 text-sm font-bold text-stone-400 hover:text-stone-200 border border-stone-700 hover:border-stone-600 rounded-xl transition-all cursor-pointer bg-transparent"
              >
                Try another email
              </button>
            </div>
          )}

          <div className="mt-6 pt-5 border-t border-stone-800 text-center">
            <Link to="/login" className="text-sm text-brand-400 hover:text-brand-300 inline-flex items-center font-bold transition-colors uppercase tracking-wider">
              <ArrowLeft className="w-4 h-4 mr-1.5" /> Back to Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
