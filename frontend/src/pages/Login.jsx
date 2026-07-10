import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/UI/ProfessionalComponents';
import { Utensils, ArrowRight, Eye, EyeOff } from 'lucide-react';
import toast from 'react-hot-toast';

const DarkInput = ({ label, rightLabel, error, className = '', ...props }) => {
  const [show, setShow] = useState(false);
  const isPassword = props.type === 'password';
  return (
    <div className="space-y-1.5 w-full text-left">
      {(label || rightLabel) && (
        <div className="flex justify-between items-center px-1">
          {label && <label className="text-sm font-semibold text-stone-300">{label}</label>}
          {rightLabel}
        </div>
      )}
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

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await login(email, password);
      toast.success(`Welcome back, ${user.name}!`);
      if (user.isAdmin) {
        navigate('/admin-dashboard');
      } else {
        navigate('/dashboard');
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Invalid credentials. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-stone-950 p-4 relative overflow-hidden text-left">
      {/* Ambient glows */}
      <div className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-[35rem] h-[35rem] bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 translate-x-1/3 translate-y-1/3 w-[35rem] h-[35rem] bg-brand-700/5 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-md relative z-10 animate-in fade-in zoom-in-95 duration-500">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8 text-center">
          <div className="w-14 h-14 bg-gradient-to-br from-brand-400 to-brand-650 rounded-2xl flex items-center justify-center shadow-xl shadow-brand-500/20 mb-4 border border-brand-300/20">
            <Utensils className="text-white w-6 h-6" />
          </div>
          <h1 className="text-3xl font-black text-stone-100 tracking-tight uppercase">BuffetGo</h1>
          <p className="text-stone-400 mt-2 text-sm font-medium">Sign in to orchestrate premium gastronomy details.</p>
        </div>

        {/* Dark card — using plain div to prevent bg-white override */}
        <div className="p-8 rounded-2xl bg-stone-900 border border-stone-800 shadow-2xl shadow-black/40">
          <form onSubmit={handleSubmit} className="space-y-5">
            <DarkInput
              label="Email Address"
              type="email"
              placeholder="name@restaurant.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <DarkInput
              label="Password"
              rightLabel={
                <Link to="/forgot-password" className="text-xs text-brand-400 hover:text-brand-300 transition-colors font-bold uppercase tracking-wider">
                  Forgot password?
                </Link>
              }
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <Button
              type="submit"
              className="w-full h-12 mt-2 cursor-pointer"
              disabled={loading}
            >
              {loading ? 'Verifying...' : (
                <span className="flex items-center justify-center font-bold">
                  Sign in <ArrowRight className="w-4 h-4 ml-2" />
                </span>
              )}
            </Button>
          </form>

          <div className="mt-6 pt-5 border-t border-stone-800 text-center">
            <p className="text-sm text-stone-400 font-medium">
              New to our lounge?{' '}
              <Link to="/register" className="text-brand-400 font-black hover:text-brand-300 transition-colors uppercase tracking-wide">
                Register
              </Link>
            </p>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-stone-600 font-bold uppercase tracking-wider">
          © 2026 BuffetGo Gourmet · All Slots Secure
        </p>
      </div>
    </div>
  );
};

export default Login;
