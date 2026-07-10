import React, { useState, useRef, useEffect } from 'react';
import { Menu, Bell, User, LogOut, LayoutDashboard, Settings, ChevronDown } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const Navbar = ({ toggleSidebar }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [profileOpen, setProfileOpen] = useState(false);
  const [bellOpen, setBellOpen] = useState(false);
  const profileRef = useRef(null);
  const bellRef = useRef(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handler = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) setProfileOpen(false);
      if (bellRef.current && !bellRef.current.contains(e.target)) setBellOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleLogout = () => {
    setProfileOpen(false);
    logout();
    toast.success('Signed out successfully');
    navigate('/login');
  };

  const dashboardPath = user?.isAdmin ? '/admin-dashboard' : '/dashboard';

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-stone-200/60 bg-white/80 backdrop-blur-md px-4 md:px-8 lg:px-10">
      {/* Left: hamburger + brand on mobile */}
      <div className="flex items-center gap-3">
        <button
          onClick={toggleSidebar}
          className="rounded-xl p-2 text-stone-400 hover:bg-stone-100 hover:text-stone-700 lg:hidden cursor-pointer transition-colors"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="hidden md:flex items-center gap-2 text-xs text-stone-400 font-semibold uppercase tracking-widest">
          <span className="text-stone-300">/</span>
          <span>{user?.isAdmin ? 'Admin Console' : 'Customer Portal'}</span>
        </div>
      </div>

      {/* Right: notifications + profile */}
      <div className="flex items-center gap-2">

        {/* Bell / Notifications */}
        <div className="relative" ref={bellRef}>
          <button
            onClick={() => { setBellOpen(o => !o); setProfileOpen(false); }}
            className="relative rounded-xl p-2.5 text-stone-400 hover:bg-stone-100 hover:text-stone-700 transition-colors cursor-pointer border border-transparent hover:border-stone-200/60"
          >
            <Bell className="h-4 w-4" />
            <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-brand-500 border-2 border-white" />
          </button>

          {bellOpen && (
            <div className="absolute right-0 top-full mt-2 w-72 bg-white rounded-2xl border border-stone-200/60 shadow-xl shadow-stone-200/40 overflow-hidden z-50 animate-in fade-in zoom-in-95 duration-150">
              <div className="p-4 border-b border-stone-100 flex items-center justify-between">
                <h3 className="text-sm font-bold text-stone-900 uppercase tracking-widest">Notifications</h3>
                <span className="text-[10px] font-black text-brand-600 uppercase tracking-wider bg-brand-50 border border-brand-100 px-2 py-0.5 rounded-full">New</span>
              </div>
              <div className="p-3 space-y-1">
                <div className="flex items-start gap-3 p-3 rounded-xl hover:bg-stone-50 transition-colors cursor-pointer group">
                  <div className="w-2 h-2 rounded-full bg-brand-500 mt-1.5 shrink-0" />
                  <div>
                    <p className="text-xs font-bold text-stone-800">Reservation system active</p>
                    <p className="text-[10px] text-stone-400 font-medium mt-0.5">All bookings are synced in real-time.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 rounded-xl hover:bg-stone-50 transition-colors cursor-pointer">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                  <div>
                    <p className="text-xs font-bold text-stone-800">System is operational</p>
                    <p className="text-[10px] text-stone-400 font-medium mt-0.5">Backend & database connected.</p>
                  </div>
                </div>
              </div>
              <div className="p-3 border-t border-stone-100">
                <button
                  onClick={() => { setBellOpen(false); navigate(dashboardPath); }}
                  className="w-full text-xs font-bold text-brand-600 hover:text-brand-700 text-center py-1 cursor-pointer transition-colors uppercase tracking-wider"
                >
                  View Dashboard →
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Divider */}
        <div className="h-8 w-px bg-stone-200/60 mx-1" />

        {/* Profile dropdown */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => { setProfileOpen(o => !o); setBellOpen(false); }}
            className="flex items-center gap-2.5 rounded-xl px-3 py-2 hover:bg-stone-100 transition-colors cursor-pointer group"
          >
            <div className="h-8 w-8 rounded-lg bg-stone-900 flex items-center justify-center text-white text-sm font-black border border-stone-700 shadow-sm shrink-0">
              {user?.name?.[0]?.toUpperCase() || <User className="w-4 h-4 text-stone-300" />}
            </div>
            <div className="text-right hidden sm:block">
              <p className="text-xs font-bold text-stone-800 leading-none tracking-tight">{user?.name}</p>
              <p className="text-[10px] font-bold text-stone-400 uppercase tracking-wider mt-0.5">
                {user?.isAdmin ? 'Admin' : 'Customer'}
              </p>
            </div>
            <ChevronDown className={`w-3.5 h-3.5 text-stone-400 transition-transform duration-200 ${profileOpen ? 'rotate-180' : ''}`} />
          </button>

          {profileOpen && (
            <div className="absolute right-0 top-full mt-2 w-52 bg-white rounded-2xl border border-stone-200/60 shadow-xl shadow-stone-200/40 overflow-hidden z-50 animate-in fade-in zoom-in-95 duration-150">
              {/* User info */}
              <div className="p-4 border-b border-stone-100 bg-stone-50/50">
                <p className="text-sm font-bold text-stone-900 truncate">{user?.name}</p>
                <p className="text-[10px] text-stone-400 font-semibold uppercase tracking-wider mt-0.5">
                  {user?.isAdmin ? 'Administrator' : 'Valued Guest'}
                </p>
              </div>

              {/* Menu items */}
              <div className="p-2 space-y-0.5">
                <button
                  onClick={() => { setProfileOpen(false); navigate(dashboardPath); }}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-stone-700 hover:bg-stone-100 hover:text-stone-900 transition-colors cursor-pointer text-left"
                >
                  <LayoutDashboard className="w-4 h-4 text-stone-400" />
                  Dashboard
                </button>

                {user?.isAdmin && (
                  <button
                    onClick={() => { setProfileOpen(false); navigate('/admin-analytics'); }}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-stone-700 hover:bg-stone-100 hover:text-stone-900 transition-colors cursor-pointer text-left"
                  >
                    <Settings className="w-4 h-4 text-stone-400" />
                    Analytics
                  </button>
                )}
              </div>

              {/* Logout */}
              <div className="p-2 border-t border-stone-100">
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-red-600 hover:bg-red-50 transition-colors cursor-pointer text-left"
                >
                  <LogOut className="w-4 h-4" />
                  Sign Out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
