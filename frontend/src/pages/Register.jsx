import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/UI/ProfessionalComponents';
import { Utensils, UserPlus, Eye, EyeOff } from 'lucide-react';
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

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await register({ name, email, password });
      toast.success('Account created! Please sign in.');
      navigate('/login');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-stone-950 p-4 py-12 relative overflow-hidden text-left">
      <div className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-[35rem] h-[35rem] bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 translate-x-1/3 translate-y-1/3 w-[35rem] h-[35rem] bg-brand-700/5 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-md relative z-10 animate-in fade-in zoom-in-95 duration-500">
        <div className="flex flex-col items-center mb-8 text-center">
          <div className="w-14 h-14 bg-gradient-to-br from-brand-400 to-brand-650 rounded-2xl flex items-center justify-center shadow-xl shadow-brand-500/20 mb-4 border border-brand-300/20">
            <Utensils className="text-white w-6 h-6" />
          </div>
          <h1 className="text-3xl font-black text-stone-100 tracking-tight uppercase">Join BuffetGo</h1>
          <p className="text-stone-400 mt-2 text-sm font-medium">Create your account for premium dining access.</p>
        </div>

        <div className="p-8 rounded-2xl bg-stone-900 border border-stone-800 shadow-2xl shadow-black/40">
          <form onSubmit={handleSubmit} className="space-y-5">
            <DarkInput
              label="Full Name"
              type="text"
              placeholder="e.g. John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <DarkInput
              label="Email Address"
              type="email"
              placeholder="john@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <DarkInput
              label="Password"
              type="password"
              placeholder="At least 8 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={8}
            />

            <div className="flex items-center space-x-2 px-1 py-1">
              <input
                type="checkbox"
                className="rounded border-stone-600 h-4 w-4 bg-stone-800 accent-brand-500 cursor-pointer"
                required
              />
              <label className="text-xs text-stone-400 font-semibold">
                I agree to the{' '}
                <Link to="#" className="text-brand-400 underline">Terms</Link>{' '}
                and{' '}
                <Link to="#" className="text-brand-400 underline">Privacy Policy</Link>
              </label>
            </div>

            <Button
              type="submit"
              className="w-full h-12 mt-1 cursor-pointer"
              disabled={loading}
            >
              {loading ? 'Creating...' : (
                <span className="flex items-center justify-center font-bold">
                  Create Account <UserPlus className="w-4 h-4 ml-2" />
                </span>
              )}
            </Button>
          </form>

          <div className="mt-6 pt-5 border-t border-stone-800 text-center">
            <p className="text-sm text-stone-400 font-medium">
              Already have an account?{' '}
              <Link to="/login" className="text-brand-400 font-black hover:text-brand-300 transition-colors uppercase tracking-wide">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
