import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Card, Button, Input } from '../components/UI/ProfessionalComponents';
import { Plus, Edit3, Trash2, Utensils, IndianRupee, Save, X, Search, CheckCircle2, XCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';

const AdminMenu = () => {
    const [menuItems, setMenuItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [formData, setFormData] = useState({ name: '', category: 'Starters', price: '', description: '', isAvailable: true });
    const [editingId, setEditingId] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const { user } = useAuth();

    useEffect(() => {
        const fetchMenu = async () => {
            try {
                const { data } = await axios.get('http://localhost:5000/api/menu');
                setMenuItems(data);
                setLoading(false);
            } catch (err) {
                toast.error('Failed to fetch menu');
                setLoading(false);
            }
        };
        fetchMenu();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const loadToast = toast.loading(editingId ? 'Updating menu entry...' : 'Creating menu entry...');
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            if (editingId) {
                const { data } = await axios.put(`http://localhost:5000/api/menu/${editingId}`, formData, config);
                setMenuItems(menuItems.map(item => item._id === editingId ? data : item));
                setEditingId(null);
                toast.success('Item updated successfully', { id: loadToast });
            } else {
                const { data } = await axios.post('http://localhost:5000/api/menu', formData, config);
                setMenuItems([...menuItems, data]);
                toast.success('Item added successfully', { id: loadToast });
            }
            setFormData({ name: '', category: 'Starters', price: '', description: '', isAvailable: true });
        } catch (err) {
            toast.error('Operation failed', { id: loadToast });
        }
    };

    const handleEdit = (item) => {
        setEditingId(item._id);
        setFormData({ ...item });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this menu item?')) return;
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            await axios.delete(`http://localhost:5000/api/menu/${id}`, config);
            toast.success('Item removed');
            setMenuItems(menuItems.filter(item => item._id !== id));
        } catch (err) {
            toast.error('Delete failed');
        }
    };

    const filteredItems = menuItems.filter(item => 
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) return (
        <div className="space-y-6">
            <div className="h-10 w-48 bg-stone-200/60 shimmer" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[1,2,3,4].map(i => <div key={i} className="h-44 bg-stone-200/60 shimmer" />)}
            </div>
        </div>
    );

    return (
        <div className="space-y-10 text-left">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h2 className="text-3xl font-black text-stone-900 tracking-tight">Menu Architect</h2>
                    <p className="text-stone-500 mt-1 font-medium">Design, refine, and orchestrate customer-facing buffet packages.</p>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
                {/* Form Section */}
                <Card className="lg:col-span-1 p-8 border-stone-200/60 bg-white sticky top-24">
                    <div className="flex items-center space-x-3 mb-6">
                        <div className="p-2.5 bg-brand-500 rounded-xl shadow-lg shadow-brand-500/20">
                             {editingId ? <Edit3 className="w-5 h-5 text-white" /> : <Plus className="w-5 h-5 text-white" />}
                        </div>
                        <h3 className="text-xl font-bold text-stone-950 uppercase tracking-tight">
                            {editingId ? 'Refine Dish' : 'Create Dish'}
                        </h3>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <Input 
                            label="Dish Name"
                            placeholder="e.g. Sizzling Paneer Tikka"
                            value={formData.name}
                            onChange={e => setFormData({...formData, name: e.target.value})}
                            required
                        />
                        <div className="space-y-2 text-left">
                            <label className="text-sm font-semibold text-stone-700 ml-1">Category Route</label>
                            <div className="relative">
                                <select 
                                    className="w-full h-11 bg-white border border-stone-200 rounded-xl px-4 text-sm font-semibold focus:ring-2 focus:ring-brand-500/20 focus:border-brand-505 outline-none transition-all cursor-pointer appearance-none"
                                    value={formData.category} 
                                    onChange={e => setFormData({...formData, category: e.target.value})}
                                >
                                    <option>Starters</option>
                                    <option>Main Course</option>
                                    <option>Desserts</option>
                                    <option>Beverages</option>
                                </select>
                                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-stone-400 text-xs">▼</div>
                            </div>
                        </div>
                        <Input 
                            label="Price Tag (₹)"
                            type="number"
                            placeholder="0.00"
                            value={formData.price}
                            onChange={e => setFormData({...formData, price: e.target.value})}
                            required
                        />
                        <div className="space-y-2 text-left">
                             <label className="text-sm font-semibold text-stone-700 ml-1">Gourmet Description</label>
                             <textarea 
                                className="w-full h-24 bg-white border border-stone-200 rounded-xl px-4 py-3 text-xs focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none transition-all resize-none font-medium text-stone-700"
                                placeholder="Detail primary pairings, seasoning details, or allergy info..."
                                value={formData.description}
                                onChange={e => setFormData({...formData, description: e.target.value})}
                             />
                        </div>
                        
                        <div className="flex items-center justify-between p-4 bg-stone-50 rounded-xl border border-stone-200/40">
                            <span className="text-xs font-bold text-stone-605 uppercase tracking-wider">Active in Diner App</span>
                            <input 
                                type="checkbox" 
                                className="w-5 h-5 rounded border-stone-300 text-brand-500 focus:ring-brand-500/25 transition-all cursor-pointer accent-brand-500"
                                checked={formData.isAvailable} 
                                onChange={e => setFormData({...formData, isAvailable: e.target.checked})} 
                            />
                        </div>

                        <div className="pt-4 flex flex-col gap-3">
                            <Button type="submit" className="w-full h-12 shadow-brand-500/10 cursor-pointer">
                                {editingId ? <><Save className="w-4 h-4 mr-2" /> Save Package</> : <><Plus className="w-4 h-4 mr-2" /> Add to Menu</>}
                            </Button>
                            {editingId && (
                                <Button variant="secondary" className="w-full h-12 text-stone-600 group cursor-pointer" onClick={() => {
                                    setEditingId(null);
                                    setFormData({ name: '', category: 'Starters', price: '', description: '', isAvailable: true });
                                }}>
                                    <X className="w-4 h-4 mr-2 group-hover:rotate-90 transition-transform" /> Cancel Adjustments
                                </Button>
                            )}
                        </div>
                    </form>
                </Card>

                {/* List Section */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400" />
                        <input 
                            type="text"
                            placeholder="Find culinary item by name or section..."
                            className="w-full h-14 bg-white border border-stone-200/70 rounded-2xl pl-12 pr-4 text-sm font-semibold focus:ring-4 focus:ring-brand-500/5 outline-none transition-all shadow-sm"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {filteredItems.map(item => (
                            <motion.div
                                key={item._id}
                                layout
                                initial={{ opacity: 0, scale: 0.98 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.2 }}
                            >
                                <Card className="group bg-white border-stone-200/50 hover:border-brand-200/80 transition-all duration-300">
                                    <div className="p-6">
                                        <div className="flex justify-between items-start mb-4">
                                            <span className="px-2.5 py-1 bg-stone-900 text-stone-100 rounded-lg text-[9px] font-black uppercase tracking-wider">
                                                {item.category}
                                            </span>
                                            <div className="flex items-center space-x-1">
                                                <Button variant="ghost" size="icon" className="h-8 w-8 text-stone-400 hover:text-brand-600 hover:bg-brand-50 cursor-pointer" onClick={() => handleEdit(item)}>
                                                    <Edit3 className="w-4 h-4" />
                                                </Button>
                                                <Button variant="ghost" size="icon" className="h-8 w-8 text-stone-400 hover:text-red-650 hover:bg-red-50 cursor-pointer" onClick={() => handleDelete(item._id)}>
                                                    <Trash2 className="w-4 h-4" />
                                                </Button>
                                            </div>
                                        </div>
                                        
                                        <h4 className="text-lg font-bold text-stone-900 group-hover:text-brand-650 transition-colors uppercase tracking-tight">
                                            {item.name}
                                        </h4>
                                        <p className="text-xs text-stone-400 mt-1 line-clamp-2 min-h-[32px] font-medium leading-relaxed">
                                            {item.description || 'No description provided for this culinary delight.'}
                                        </p>

                                        <div className="mt-6 pt-5 border-t border-stone-100/70 flex items-center justify-between">
                                            <span className="text-xl font-black text-stone-900">₹{item.price}</span>
                                            <div className="flex items-center space-x-2">
                                                {item.isAvailable ? (
                                                    <span className="flex items-center text-[10px] font-black text-emerald-600 uppercase tracking-wider leading-none">
                                                        <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> Available
                                                    </span>
                                                ) : (
                                                    <span className="flex items-center text-[10px] font-black text-red-600 uppercase tracking-wider leading-none">
                                                        <XCircle className="w-3.5 h-3.5 mr-1" /> Disabled
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminMenu;
