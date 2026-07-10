import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import { useAuth } from '../context/AuthContext';
import { Card } from '../components/UI/ProfessionalComponents';
import { motion } from 'framer-motion';
import {
    CalendarCheck, Utensils, LayoutGrid, FileText,
    Star, MapPin, Clock, ChevronRight, CheckCircle,
    XCircle, AlertCircle, Loader2, UtensilsCrossed
} from 'lucide-react';

const statusConfig = {
    pending:   { icon: Clock,        color: 'text-amber-600',  bg: 'bg-amber-50 border-amber-100',   label: 'Pending Approval' },
    confirmed: { icon: CheckCircle,  color: 'text-emerald-700',bg: 'bg-emerald-50 border-emerald-100', label: 'Confirmed' },
    cancelled: { icon: XCircle,      color: 'text-red-600',    bg: 'bg-red-50 border-red-100',     label: 'Cancelled' },
    completed: { icon: CheckCircle,  color: 'text-brand-600',   bg: 'bg-brand-50 border-brand-100',    label: 'Done' },
};

const quickLinks = [
    { to: '/menu',             icon: Utensils,      label: 'Browse Menu',     desc: 'Explore culinary creations',  color: 'bg-brand-500 hover:bg-brand-600' },
    { to: '/book',             icon: CalendarCheck, label: 'Book a Table',    desc: 'Reserve for your next fine dine', color: 'bg-brand-600 hover:bg-brand-700' },
    { to: '/tables',           icon: LayoutGrid,    label: 'Tables View',     desc: 'See interactive floor seating',       color: 'bg-stone-800 hover:bg-stone-900' },
    { to: '/my-reservations',  icon: FileText,      label: 'My Bookings',     desc: 'Track active reservations',    color: 'bg-brand-700 hover:bg-brand-800' },
    { to: '/my-invoices',      icon: FileText,      label: 'My Invoices',     desc: 'Download payment receipts',        color: 'bg-stone-700 hover:bg-stone-800' },
    { to: '/ratings',          icon: Star,          label: 'Rate Us',         desc: 'Leave your feedback',       color: 'bg-brand-400 hover:bg-brand-500' },
    { to: '/location',         icon: MapPin,        label: 'Our Location',    desc: 'Find directions to our section',          color: 'bg-stone-800 hover:bg-stone-900' },
];

const CustomerDashboard = () => {
    const { user } = useAuth();
    const [reservations, setReservations] = useState([]);
    const [menuCount, setMenuCount]       = useState(0);
    const [tableCount, setTableCount]     = useState(0);
    const [loading, setLoading]           = useState(true);

    useEffect(() => {
        const load = async () => {
            try {
                const [resvRes, menuRes, tableRes] = await Promise.all([
                    api.get('/reservations/my'),
                    api.get('/menu'),
                    api.get('/tables'),
                ]);
                setReservations(resvRes.data);
                setMenuCount(menuRes.data.filter(m => m.isAvailable).length);
                setTableCount(tableRes.data.filter(t => t.status === 'available').length);
            } catch (_) {
                // silently fail — dashboard still shows
            } finally {
                setLoading(false);
            }
        };
        load();
    }, []);

    const totalBookings   = reservations.length;
    const activeBookings  = reservations.filter(r => r.status === 'confirmed' || r.status === 'pending').length;
    const recentBookings  = [...reservations].reverse().slice(0, 4);

    const firstName = user?.name?.split(' ')[0] || 'there';

    const stats = [
        { label: 'Total Bookings',   value: totalBookings,  icon: CalendarCheck, color: 'text-brand-600',    bg: 'bg-brand-50' },
        { label: 'Active Bookings',  value: activeBookings, icon: Clock,         color: 'text-brand-700',  bg: 'bg-brand-50' },
        { label: 'Menu Items',       value: menuCount,      icon: Utensils,      color: 'text-stone-700', bg: 'bg-stone-100', suffix: ' live' },
        { label: 'Seating Available', value: tableCount,     icon: LayoutGrid,    color: 'text-stone-800',   bg: 'bg-stone-100' },
    ];

    return (
        <div className="space-y-10 pb-10 text-left">
            {/* Hero Greeting */}
            <motion.div 
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-stone-900 via-stone-800 to-brand-950 p-8 md:p-12 text-white shadow-xl shadow-stone-950/20 border border-stone-800"
            >
                <div className="relative z-10 max-w-2xl">
                    <p className="text-brand-400 text-xs font-black uppercase tracking-widest mb-3">Est. 2026</p>
                    <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-4">
                        Welcome back, {firstName}! 👋
                    </h1>
                    <p className="text-stone-300 text-base leading-relaxed font-medium">
                        Welcome to BuffetGo Signature Lounge. Discover exquisite cuisines, track your upcoming luxury slots, or coordinate booking coordinates here.
                    </p>
                    <Link
                        to="/book"
                        className="inline-flex items-center gap-2 mt-8 bg-brand-500 text-white font-bold px-6 py-3 rounded-xl text-sm hover:bg-brand-600 transition-colors shadow-lg shadow-brand-500/25"
                    >
                        <CalendarCheck className="w-4 h-4" /> Reserve Dinner Slot
                    </Link>
                </div>
                {/* Decorative glows */}
                <div className="absolute -top-12 -right-12 w-64 h-64 bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute -bottom-20 right-10 w-80 h-80 bg-brand-700/5 rounded-full blur-3xl pointer-events-none" />
            </motion.div>

            {/* Stats Row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                {stats.map((s, i) => (
                    <Card key={i} className="p-5 md:p-6 transition-all duration-300 hover:shadow-md hover:border-brand-100">
                        {loading ? (
                            <div className="space-y-3">
                                <div className="h-8 w-8 rounded-xl bg-stone-200/60 shimmer" />
                                <div className="h-6 w-16 bg-stone-200/60 shimmer rounded-lg" />
                                <div className="h-4 w-24 bg-stone-200/60 shimmer rounded" />
                            </div>
                        ) : (
                            <div className="flex items-start justify-between">
                                <div>
                                    <div className={`inline-flex p-2.5 rounded-xl ${s.bg} ${s.color} mb-3 border border-stone-200/40`}>
                                        <s.icon className="w-5 h-5" />
                                    </div>
                                    <p className="text-3xl font-black text-stone-900">
                                        {s.value}
                                        <span className="text-xs font-semibold text-stone-400 tracking-tight ml-1">{s.suffix || ''}</span>
                                    </p>
                                    <p className="text-xs font-bold text-stone-500 mt-1 uppercase tracking-wider">{s.label}</p>
                                </div>
                            </div>
                        )}
                    </Card>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Quick Links */}
                <div className="lg:col-span-2 space-y-4">
                    <h2 className="text-lg font-black text-stone-900 uppercase tracking-wider">Quick Dining Hub</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {quickLinks.map(link => (
                            <Link key={link.to} to={link.to}>
                                <Card className="p-5 group hover:-translate-y-0.5 hover:shadow-md transition-all duration-350 cursor-pointer border-stone-200/60">
                                    <div className="flex items-center gap-4">
                                        <div className={`${link.color} text-white p-3 rounded-xl flex-shrink-0 shadow-sm transition-colors duration-300`}>
                                            <link.icon className="w-5 h-5" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="font-bold text-stone-900 text-sm group-hover:text-brand-650 transition-colors tracking-tight">{link.label}</p>
                                            <p className="text-xs text-stone-400 font-medium truncate mt-0.5">{link.desc}</p>
                                        </div>
                                        <ChevronRight className="w-4 h-4 text-stone-300 group-hover:text-brand-500 group-hover:translate-x-0.5 transition-all duration-300 flex-shrink-0" />
                                    </div>
                                </Card>
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Recent Bookings */}
                <div className="space-y-4">
                    <div className="flex justify-between items-center">
                        <h2 className="text-lg font-black text-stone-900 uppercase tracking-wider">Recent Table Bookings</h2>
                        <Link to="/my-reservations" className="text-xs font-bold text-brand-600 hover:text-brand-700 transition-colors uppercase tracking-wider">View all</Link>
                    </div>

                    <Card className="divide-y divide-stone-100 border-stone-200/60">
                        {loading ? (
                            <div className="p-12 flex items-center justify-center">
                                <Loader2 className="w-6 h-6 text-brand-500 animate-spin" />
                            </div>
                        ) : recentBookings.length === 0 ? (
                            <div className="p-12 flex flex-col items-center text-center space-y-4">
                                <div className="bg-stone-50 p-4 rounded-full border border-stone-200/40">
                                    <UtensilsCrossed className="w-6 h-6 text-stone-450" />
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-stone-600">No bookings yet</p>
                                    <p className="text-xs text-stone-400 mt-1 max-w-[15rem] mx-auto">Book table spots first to sync dashboard data.</p>
                                </div>
                                <Link to="/book" className="text-xs text-brand-600 font-black hover:underline uppercase tracking-wide">Make reservation →</Link>
                            </div>
                        ) : (
                            recentBookings.map(r => {
                                const cfg = statusConfig[r.status] || statusConfig.pending;
                                const StatusIcon = cfg.icon;
                                return (
                                    <div key={r._id} className="px-5 py-4 flex items-center gap-3 hover:bg-stone-50/40 transition-colors">
                                        <div className={`${cfg.bg} p-2 rounded-xl flex-shrink-0 border`}>
                                            <StatusIcon className={`w-4 h-4 ${cfg.color}`} />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="font-bold text-stone-950 text-sm">
                                                {new Date(r.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                                            </p>
                                            <p className="text-xs text-stone-400 font-semibold mt-0.5">{r.time} · {r.guests} guest{r.guests !== 1 ? 's' : ''}</p>
                                        </div>
                                        <span className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full ${cfg.bg} ${cfg.color} border`}>
                                            {cfg.label}
                                        </span>
                                    </div>
                                );
                            })
                        )}
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default CustomerDashboard;
