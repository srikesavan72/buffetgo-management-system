import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  Calendar, 
  Utensils, 
  Package, 
  FileText, 
  BarChart3, 
  LogOut, 
  Menu, 
  X,
  User,
  Settings,
  LayoutGrid,
  MapPin,
  Star
} from 'lucide-react';

const SidebarItem = ({ to, icon: Icon, label, onClick }) => (
  <NavLink
    to={to}
    onClick={onClick}
    className={({ isActive }) => `
      flex items-center px-4 py-3 text-sm font-semibold rounded-xl transition-all duration-300
      ${isActive 
        ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/30' 
        : 'text-stone-600 hover:bg-brand-50 hover:text-brand-700'}
    `}
  >
    <Icon className="w-5 h-5 mr-3 shrink-0" />
    {label}
  </NavLink>
);

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const { user, logout } = useAuth();

  const adminLinks = [
    { to: '/admin-dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/admin-analytics', icon: BarChart3, label: 'Analytics' },
    { to: '/admin-reservations', icon: Calendar, label: 'Manage Reservations' },
    { to: '/admin-menu', icon: Utensils, label: 'Menu Management' },
    { to: '/inventory', icon: Package, label: 'Inventory' },
    { to: '/tables', icon: LayoutGrid, label: 'Table Management' },
    { to: '/location', icon: MapPin, label: 'Our Location' },
    { to: '/ratings', icon: Star, label: 'Ratings & Reviews' },
  ];

  const customerLinks = [
    { to: '/dashboard', icon: LayoutDashboard, label: 'Overview' },
    { to: '/menu', icon: Utensils, label: 'Our Menu' },
    { to: '/book', icon: Calendar, label: 'Book Table' },
    { to: '/my-reservations', icon: FileText, label: 'My Bookings' },
    { to: '/my-invoices', icon: FileText, label: 'My Invoices' },
    { to: '/tables', icon: LayoutGrid, label: 'Tables View' },
    { to: '/location', icon: MapPin, label: 'Our Location' },
    { to: '/ratings', icon: Star, label: 'Ratings & Reviews' },
  ];

  const links = user?.isAdmin ? adminLinks : customerLinks;

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-stone-950/65 backdrop-blur-sm z-40 lg:hidden"
          onClick={toggleSidebar}
        />
      )}

      <aside className={`
        fixed top-0 left-0 h-full w-66 bg-white border-r border-stone-200/60 z-50 transform transition-transform duration-300 ease-in-out lg:translate-x-0
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex flex-col h-full justify-between">
          <div>
            <div className="p-6 border-b border-stone-100/70">
              <Link to="/" className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-brand-500 rounded-xl flex items-center justify-center shadow-lg shadow-brand-500/20">
                  <Utensils className="text-white w-5 h-5" />
                </div>
                <div>
                  <span className="font-black text-xl tracking-tight text-stone-900 block leading-none">BuffetGo</span>
                  <span className="text-[10px] font-bold text-brand-600 tracking-widest uppercase">Signature Lounge</span>
                </div>
              </Link>
            </div>

            <nav className="px-4 space-y-1.5 overflow-y-auto pt-6">
              <p className="text-[9px] font-black text-stone-400 uppercase tracking-widest px-4 mb-3">Main Services</p>
              {links.map((link) => (
                <SidebarItem key={link.to} {...link} onClick={() => window.innerWidth < 1024 && toggleSidebar()} />
              ))}
            </nav>
          </div>

          <div className="p-4 border-t border-stone-100/70 space-y-2">
            <p className="text-[9px] font-black text-stone-400 uppercase tracking-widest px-4 mb-3">User Account</p>
            <button 
              onClick={logout}
              className="w-full flex items-center px-4 py-3 text-sm font-semibold text-stone-600 rounded-xl hover:bg-red-50 hover:text-red-600 transition-all duration-200 cursor-pointer"
            >
              <LogOut className="w-5 h-5 mr-3 shrink-0" />
              Logout Information
            </button>
            
            <div className="p-3 bg-stone-50 rounded-2xl flex items-center space-x-3 border border-stone-200/40">
              <div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center text-brand-600 font-bold border border-brand-100 shadow-sm shrink-0">
                {user?.name?.[0]?.toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-stone-900 truncate tracking-tight">{user?.name}</p>
                <p className="text-[10px] font-semibold text-brand-600/90 tracking-wider uppercase">{user?.isAdmin ? 'Administrator' : 'Valued Diner'}</p>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
