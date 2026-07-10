import React, { useState, useEffect } from 'react';
import api from '../api';
import { Card, Button, Badge, Input } from '../components/UI/ProfessionalComponents';
import { LayoutGrid, Plus, Users, Trash2, Check, X, MapPin, CalendarCheck } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';

const TableManagement = () => {
    const [tables, setTables] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showAddModal, setShowAddModal] = useState(false);
    const [newTable, setNewTable] = useState({ number: '', capacity: '', location: '', status: 'available' });
    const [bookingTable, setBookingTable] = useState(null);
    const [bookingForm, setBookingForm] = useState({ date: '', time: '', guests: 1 });
    const [bookingSubmitting, setBookingSubmitting] = useState(false);
    const { user } = useAuth();

    const fetchTables = async () => {
        try {
            const { data } = await api.get('/tables');
            setTables(data);
        } catch (err) {
            toast.error('Failed to fetch tables');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTables();
    }, []);

    const handleAddTable = async (e) => {
        e.preventDefault();
        const loadToast = toast.loading('Adding seating coordinates...');
        try {
            await api.post('/tables', newTable);
            toast.success('Table registered successfully', { id: loadToast });
            setShowAddModal(false);
            setNewTable({ number: '', capacity: '', location: '', status: 'available' });
            fetchTables();
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to add table', { id: loadToast });
        }
    };

    const handleUpdateStatus = async (id, status) => {
        try {
            await api.put(`/tables/${id}`, { status });
            toast.success('Status updated');
            fetchTables();
        } catch (err) {
            toast.error('Failed to update status');
        }
    };

    const handleDeleteTable = async (id) => {
        if (!window.confirm('Are you sure you want to delete this table?')) return;
        try {
            await api.delete(`/tables/${id}`);
            toast.success('Table deleted');
            fetchTables();
        } catch (err) {
            toast.error('Failed to delete table');
        }
    };

    const handleBookTable = async (e) => {
        e.preventDefault();
        setBookingSubmitting(true);
        const loadToast = toast.loading('Pre-booking tables slot...');
        try {
            await api.post('/reservations', {
                date: bookingForm.date,
                time: bookingForm.time,
                guests: bookingForm.guests,
                notes: `Table ${bookingTable.number} (${bookingTable.location})`,
            });
            toast.success(`Table ${bookingTable.number} reserved! Check My Bookings.`, { id: loadToast });
            setBookingTable(null);
            setBookingForm({ date: '', time: '', guests: 1 });
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to book table', { id: loadToast });
        } finally {
            setBookingSubmitting(false);
        }
    };

    const getStatusVariant = (status) => {
        switch (status) {
            case 'available': return 'success';
            case 'occupied': return 'danger';
            case 'reserved': return 'warning';
            default: return 'stone';
        }
    };

    if (loading) return (
        <div className="space-y-6 text-left">
            <div className="h-10 w-48 bg-stone-200 animate-pulse rounded-xl shimmer" />
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                 {[1,2,3,4].map(i => <div key={i} className="h-24 bg-stone-105 animate-pulse rounded-2xl shimmer" />)}
            </div>
        </div>
    );

    return (
        <div className="space-y-8 text-left">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                     <h2 className="text-3xl font-black text-stone-900 tracking-tight">Tables & Seating Layout</h2>
                     <p className="text-stone-500 mt-1 font-medium">Coordinate interactive dining floors, seating configurations, and capacity caps.</p>
                </div>
                {user?.isAdmin && (
                    <Button onClick={() => setShowAddModal(true)} className="shadow-brand-500/10 cursor-pointer">
                        <Plus className="w-4 h-4 mr-2" /> Add Floor Table
                    </Button>
                )}
            </div>

            {/* Statistics Row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                {[
                    { label: 'Total Tables', value: tables.length, icon: LayoutGrid, color: 'text-stone-700 bg-stone-105' },
                    { label: 'Available', value: tables.filter(t => t.status === 'available').length, icon: Check, color: 'text-emerald-700 bg-emerald-50 border border-emerald-100/50' },
                    { label: 'Occupied', value: tables.filter(t => t.status === 'occupied').length, icon: Users, color: 'text-red-750 bg-red-50 border border-red-100/60' },
                    { label: 'Reserved Slot', value: tables.filter(t => t.status === 'reserved').length, icon: MapPin, color: 'text-amber-700 bg-amber-50 border border-amber-100/60' },
                ].map((stat, i) => (
                    <Card key={i} className="p-4 flex items-center gap-4 bg-white border border-stone-200/50">
                        <div className={`${stat.color} p-2.5 rounded-xl`}>
                            <stat.icon className="w-5 h-5" />
                        </div>
                        <div>
                            <p className="text-[10px] font-black text-stone-400 uppercase tracking-widest leading-none">{stat.label}</p>
                            <p className="text-2xl font-black text-stone-900 mt-1 tracking-tight">{stat.value}</p>
                        </div>
                    </Card>
                ))}
            </div>

            {/* Tables Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {tables.map((table) => (
                    <motion.div
                        layout
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        key={table._id}
                    >
                        <Card className="group bg-white border-stone-200/50 hover:border-brand-200 transition-all duration-350">
                            <div className="p-6 space-y-4">
                                <div className="flex justify-between items-start">
                                    <div className="w-12 h-12 bg-stone-50 rounded-2xl flex items-center justify-center border border-stone-200/40 group-hover:bg-brand-50 group-hover:border-brand-100 transition-colors">
                                        <span className="text-lg font-black text-stone-750 group-hover:text-brand-650 tracking-tight">{table.number}</span>
                                    </div>
                                    <span className={`px-2 py-0.5 border rounded-full text-[9px] font-black uppercase tracking-wider ${
                                        table.status === 'available' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                                        table.status === 'occupied' ? 'bg-red-50 text-red-700 border-red-100' :
                                        'bg-amber-50 text-amber-700 border-amber-100'
                                    }`}>
                                        {table.status}
                                    </span>
                                </div>

                                <div className="space-y-1.5 pt-2 text-left">
                                    <div className="flex items-center text-xs font-semibold text-stone-500 uppercase tracking-wide">
                                        <Users className="w-4 h-4 mr-2 text-stone-400" />
                                        Max Limit: <span className="font-bold text-stone-900 ml-1.5">{table.capacity} diners</span>
                                    </div>
                                    <div className="flex items-center text-xs font-semibold text-stone-500 uppercase tracking-wide">
                                        <MapPin className="w-4 h-4 mr-2 text-stone-400" />
                                        Floor Zone: <span className="font-bold text-stone-900 ml-1.5">{table.location}</span>
                                    </div>
                                </div>

                                <div className="pt-4 border-t border-stone-100/70 flex gap-2">
                                    {user?.isAdmin ? (
                                        <>
                                            <div className="relative flex-1">
                                                <select
                                                    className="w-full bg-stone-50 border border-stone-200 rounded-lg text-[10px] font-black uppercase tracking-wider px-2 py-1.5 focus:ring-2 focus:ring-brand-500/10 focus:border-brand-500 outline-none transition-all cursor-pointer appearance-none text-center"
                                                    value={table.status}
                                                    onChange={(e) => handleUpdateStatus(table._id, e.target.value)}
                                                >
                                                    <option value="available">Available</option>
                                                    <option value="occupied">Occupied</option>
                                                    <option value="reserved">Reserved</option>
                                                </select>
                                            </div>
                                            <Button variant="ghost" size="icon" onClick={() => handleDeleteTable(table._id)} className="h-8 w-8 text-stone-405 hover:text-red-650 hover:bg-red-50 cursor-pointer">
                                                <Trash2 className="w-3.5 h-3.5" />
                                            </Button>
                                        </>
                                    ) : table.status === 'available' ? (
                                        <Button
                                            className="w-full text-xs cursor-pointer shadow-brand-500/5"
                                            size="sm"
                                            onClick={() => setBookingTable(table)}
                                        >
                                            <CalendarCheck className="w-4 h-4 mr-2" />
                                            Book Table
                                        </Button>
                                    ) : (
                                        <div className="w-full h-8 flex items-center justify-center rounded-xl bg-stone-50 border border-stone-100 text-stone-400 text-[10px] font-black uppercase tracking-widest">
                                            {table.status === 'occupied' ? 'Occupied slot' : 'Reserved Slot'}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </Card>
                    </motion.div>
                ))}
            </div>

            {/* Add Table Modal */}
            <AnimatePresence>
                {showAddModal && (
                    <div className="fixed inset-0 bg-stone-950/65 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-white rounded-2xl shadow-xl w-full max-w-md p-8 border border-stone-200/60 flex flex-col space-y-6 text-left"
                        >
                            <div className="flex justify-between items-center pb-4 border-b border-stone-150">
                                <h3 className="text-xl font-bold text-stone-900 uppercase tracking-tight">Add Floor Table</h3>
                                <button onClick={() => setShowAddModal(false)} className="text-stone-400 hover:text-stone-605 transition-colors cursor-pointer">
                                    <X className="w-5 h-5" />
                                </button>
                            </div>
                            <form onSubmit={handleAddTable} className="space-y-4">
                                <Input
                                    label="Table Number Identifier"
                                    type="number"
                                    value={newTable.number}
                                    onChange={(e) => setNewTable({...newTable, number: e.target.value})}
                                    required
                                />
                                <Input
                                    label="Maximum Seating Capacity"
                                    type="number"
                                    value={newTable.capacity}
                                    onChange={(e) => setNewTable({...newTable, capacity: e.target.value})}
                                    required
                                />
                                <Input
                                    label="Floor Location Zone"
                                    placeholder="e.g. Indoor, Terrace, VIP section"
                                    value={newTable.location}
                                    onChange={(e) => setNewTable({...newTable, location: e.target.value})}
                                    required
                                />
                                <div className="pt-4 flex gap-4">
                                    <Button type="button" variant="outline" className="flex-1 h-12 cursor-pointer" onClick={() => setShowAddModal(false)}>Cancel</Button>
                                    <Button type="submit" variant="primary" className="flex-1 h-12 cursor-pointer">Register Table</Button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Book Table Modal */}
            <AnimatePresence>
                {bookingTable && (
                    <div className="fixed inset-0 bg-stone-950/65 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8 border border-stone-200/60 animate-in zoom-in duration-200 space-y-6 text-left"
                        >
                            <div className="flex justify-between items-center pb-4 border-b border-stone-150">
                                <h3 className="text-xl font-bold text-stone-900 uppercase tracking-tight">Reserve Table</h3>
                                <button onClick={() => setBookingTable(null)} className="text-stone-400 hover:text-stone-700 transition-colors cursor-pointer">
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            <div className="p-4 bg-stone-50 border border-stone-200/40 rounded-xl space-y-1 text-left">
                                <p className="text-[10px] font-black text-stone-400 uppercase tracking-wider">Allocated Table</p>
                                <p className="font-bold text-stone-950 text-base">Table #{bookingTable.number}</p>
                                <div className="flex items-center gap-4 mt-1 text-xs text-stone-500 font-semibold uppercase tracking-wider">
                                    <span className="flex items-center gap-1.5"><Users className="w-3.5 h-3.5 text-stone-400" /> {bookingTable.capacity} persons</span>
                                    <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-stone-400" /> {bookingTable.location}</span>
                                </div>
                            </div>

                            <form onSubmit={handleBookTable} className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2 text-left">
                                        <label className="text-sm font-semibold text-stone-700 ml-1">Dining Date</label>
                                        <input
                                            type="date"
                                            className="w-full h-11 bg-white border border-stone-200 rounded-xl px-4 text-sm focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none transition-all"
                                            value={bookingForm.date}
                                            onChange={e => setBookingForm({ ...bookingForm, date: e.target.value })}
                                            required
                                            min={new Date().toISOString().split('T')[0]}
                                        />
                                    </div>
                                    <div className="space-y-2 text-left">
                                        <label className="text-sm font-semibold text-stone-700 ml-1">Dining Time</label>
                                        <input
                                            type="time"
                                            className="w-full h-11 bg-white border border-stone-200 rounded-xl px-4 text-sm focus:ring-2 focus:ring-brand-500/20 focus:border-brand-505 outline-none transition-all"
                                            value={bookingForm.time}
                                            onChange={e => setBookingForm({ ...bookingForm, time: e.target.value })}
                                            required
                                        />
                                    </div>
                                </div>
                                <Input
                                    label="Diners Allocation Number"
                                    type="number"
                                    min="1"
                                    max={bookingTable.capacity}
                                    value={bookingForm.guests}
                                    onChange={e => setBookingForm({ ...bookingForm, guests: e.target.value })}
                                    required
                                />
                                <p className="text-[10px] text-stone-400 font-bold uppercase tracking-wider ml-1">Maximum limit: {bookingTable.capacity} capacity</p>
                                <div className="flex gap-4 pt-2">
                                    <Button type="button" variant="outline" className="flex-1 h-12 cursor-pointer" onClick={() => setBookingTable(null)}>
                                        Go Back
                                    </Button>
                                    <Button type="submit" variant="primary" className="flex-1 h-12 cursor-pointer" disabled={bookingSubmitting}>
                                        {bookingSubmitting ? 'Booking...' : 'Confirm Slot'}
                                    </Button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default TableManagement;
export { TableManagement };
