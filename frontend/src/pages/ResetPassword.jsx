import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../api';
import { Button } from '../components/UI/ProfessionalComponents';
import { Utensils, Lock, ArrowRight, ArrowLeft, CheckCircle2, Eye, EyeOff } from 'lucide-react';
import toast from 'react-hot-toast';

const DarkInput = ({ label, error, className = '', ...props }) => {
  const [show, setShow] = useState(false);
  const isPassword = props.type === 'password';
  return (
    <div className="space-y-1.5 w-full text-left">
      {label && <label className="text-sm font-semibold text-stone-300 ml-1">{label}</label>}
      <div className="relative">
        <input
          {...props}
          type={isPassword && show ? 'text' : props.type}
          className={`
            flex h-12 w-full rounded-xl border border-stone-700 bg-stone-800 px-4 py-2 text-sm text-stone-100
            placeholder:text-stone-500 focus:outline-none focus:ring-2 focus:ring-brand-500/40 focus:border-brand-500
            disabled:cursor-not-allowed disabled:opacity-50 transition-all font-medium
            ${isPassword ? 'pr-11' : ''}
            ${error ? 'border-red-500 focus:ring-red-500/30' : ''}
            ${className}
          `}
        />
        {isPassword && (
          <button
            type="button"
            tabIndex={-1}
            onClick={() => setShow(s => !s)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-500 hover:text-stone-300 transition-colors cursor-pointer"
          >
            {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        )}
      </div>
      {error && <p className="text-xs text-red-400 ml-1 mt-1">{error}</p>}
    </div>
  );
};

const ResetPassword = () => {
  const { token } = useParams();
  const navigate = useNavigate();

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      return toast.error('Passwords do not match');
    }
    setLoading(true);
    try {
      const { data } = await api.post(`/auth/reset-password/${token}`, { password });
      toast.success(data.message || 'Password reset successful!');
      setSuccess(true);
      setTimeout(() => navigate('/login'), 3000);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Token is invalid or has expired');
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
            <Lock className="text-white w-6 h-6" />
          </div>
          <h1 className="text-3xl font-black text-stone-100 tracking-tight uppercase">New Password</h1>
          <p className="text-stone-400 mt-2 text-sm font-medium">Set a secure new password for your account.</p>
        </div>

        <div className="p-8 rounded-2xl bg-stone-900 border border-stone-800 shadow-2xl shadow-black/40">
          {!success ? (
            <form onSubmit={handleSubmit} className="space-y-5">
              <DarkInput
                label="New Password"
                type="password"
                placeholder="At least 8 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={8}
              />
              <DarkInput
                label="Confirm New Password"
                type="password"
                placeholder="Re-enter your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
              <Button
                type="submit"
                className="w-full h-12 cursor-pointer"
                disabled={loading}
              >
                {loading ? 'Saving...' : (
                  <span className="flex items-center justify-center font-bold">
                    Reset Password <ArrowRight className="w-4 h-4 ml-2" />
                  </span>
                )}
              </Button>
            </form>
          ) : (
            <div className="text-center space-y-4 py-2">
              <div className="w-14 h-14 bg-emerald-900/40 rounded-full flex items-center justify-center mx-auto text-emerald-400 border border-emerald-700/40">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-stone-100">Password Reset!</h3>
              <p className="text-stone-400 text-sm font-medium leading-relaxed">
                Your password has been updated. Redirecting to login...
              </p>
              <Link to="/login">
                <Button className="w-full h-11 mt-2 cursor-pointer">
                  Go to Login
                </Button>
              </Link>
            </div>
          )}

          {!success && (
            <div className="mt-6 pt-5 border-t border-stone-800 text-center">
              <Link to="/login" className="text-sm text-brand-400 hover:text-brand-300 inline-flex items-center font-bold transition-colors uppercase tracking-wider">
                <ArrowLeft className="w-4 h-4 mr-1.5" /> Back to Login
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
