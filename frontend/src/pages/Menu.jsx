import React, { useState, useEffect } from 'react';
import api from '../api';
import { Card, Button } from '../components/UI/ProfessionalComponents';
import { motion, AnimatePresence } from 'framer-motion';
import { Utensils, CheckCircle2, XCircle, ShoppingCart, Plus, Minus, X, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

const Menu = () => {
    const [menuItems, setMenuItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [cart, setCart] = useState({});           // { itemId: quantity }
    const [showCart, setShowCart] = useState(false);
    const [orderForm, setOrderForm] = useState({ date: '', time: '', guests: 1, notes: '' });
    const [submitting, setSubmitting] = useState(false);
    const { user } = useAuth();

    useEffect(() => {
        api.get('/menu')
            .then(({ data }) => { setMenuItems(data); setLoading(false); })
            .catch(() => { toast.error('Failed to load menu'); setLoading(false); });
    }, []);

    const addToCart = (item) => {
        if (!item.isAvailable) return;
        setCart(prev => ({ ...prev, [item._id]: (prev[item._id] || 0) + 1 }));
        toast.success(`${item.name} added to cart`);
    };

    const removeFromCart = (itemId) => {
        setCart(prev => {
            const next = { ...prev };
            if (next[itemId] > 1) next[itemId]--;
            else delete next[itemId];
            return next;
        });
    };

    const clearItem = (itemId) => {
        setCart(prev => { const next = { ...prev }; delete next[itemId]; return next; });
    };

    const cartCount = Object.values(cart).reduce((a, b) => a + b, 0);
    const cartItems = Object.entries(cart).map(([id, qty]) => ({
        item: menuItems.find(m => m._id === id),
        qty,
    })).filter(c => c.item);
    const totalPrice = cartItems.reduce((sum, c) => sum + c.item.price * c.qty, 0);

    const handleOrder = async (e) => {
        e.preventDefault();
        if (cartCount === 0) { toast.error('Cart is empty'); return; }
        setSubmitting(true);
        try {
            const menuOrders = cartItems.map(c => ({ name: c.item.name, quantity: c.qty, price: c.item.price }));
            await api.post('/reservations', {
                date: orderForm.date,
                time: orderForm.time,
                guests: orderForm.guests,
                notes: `[Menu Order] ${menuOrders.map(o => `${o.quantity}x ${o.name}`).join(', ')}${orderForm.notes ? ' | ' + orderForm.notes : ''}`,
            });
            toast.success('Order placed! Check My Bookings for status.');
            setCart({});
            setShowCart(false);
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to place order');
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) return (
        <div className="space-y-12">
            {[1,2].map(i => (
                <div key={i} className="space-y-4 text-left">
                    <div className="h-8 w-48 bg-stone-200/60 shimmer" />
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[1,2,3].map(j => <div key={j} className="h-44 bg-stone-200/60 shimmer" />)}
                    </div>
                </div>
            ))}
        </div>
    );

    const categories = ['Starters', 'Main Course', 'Desserts', 'Beverages'];

    return (
        <div className="space-y-16 pb-24 text-left">
            <header className="text-center max-w-2xl mx-auto space-y-4">
                <div className="inline-flex items-center px-3.5 py-1 rounded-full bg-brand-50 border border-brand-100 text-brand-650 text-[10px] font-black uppercase tracking-widest">
                    Gastronomy Signature Lounge
                </div>
                <h2 className="text-4xl md:text-5xl font-black text-stone-900 tracking-tight leading-none">Exquisite Buffet Selection</h2>
                <p className="text-stone-500 font-medium leading-relaxed italic max-w-lg mx-auto">
                    A curated collection of culinary masterpieces, prepared with the finest ingredients and boundless passion.
                </p>
            </header>

            {categories.map(cat => {
                const items = menuItems.filter(item => item.category === cat);
                if (items.length === 0) return null;

                return (
                    <div key={cat} className="space-y-8">
                        <div className="flex items-center space-x-4">
                            <h3 className="text-xl font-bold text-stone-850 tracking-wider uppercase">{cat}</h3>
                            <div className="h-[1px] flex-1 bg-gradient-to-r from-stone-200 to-transparent"></div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {items.map(item => (
                                <motion.div
                                    key={item._id}
                                    layout
                                    initial={{ opacity: 0, y: 12 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <Card className={`group relative overflow-hidden bg-white border border-stone-200/60 transition-all duration-350 hover:shadow-xl hover:shadow-brand-500/5 ${!item.isAvailable ? 'opacity-60 grayscale-[0.3]' : 'hover:-translate-y-1'}`}>
                                        <div className="p-8 flex flex-col h-full text-left">
                                            <div className="flex justify-between items-start mb-6">
                                                <div className="bg-stone-50 p-3 rounded-2xl group-hover:bg-brand-500 group-hover:text-white transition-all duration-500 border border-stone-200/50 group-hover:border-brand-500 group-hover:-translate-y-0.5 shadow-sm text-stone-700">
                                                    <Utensils className="w-5 h-5" />
                                                </div>
                                                <div className="text-right">
                                                    <div className="text-2xl font-black text-stone-900 group-hover:text-brand-600 transition-colors">₹{item.price}</div>
                                                    <div className="text-[9px] font-black text-stone-400 uppercase tracking-widest">Per Diner</div>
                                                </div>
                                            </div>

                                            <h4 className="text-lg font-bold text-stone-900 uppercase tracking-tight">{item.name}</h4>
                                            <p className="text-sm text-stone-500 font-medium leading-relaxed mt-2 min-h-[48px] flex-1">
                                                {item.description || "A delectable dish crafted to satisfy your palate and leave a lasting impression."}
                                            </p>

                                            <div className="mt-6 pt-5 border-t border-stone-100 flex items-center justify-between gap-3">
                                                {item.isAvailable ? (
                                                    <div className="flex items-center space-x-1.5 text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100/50">
                                                        <CheckCircle2 className="w-3.5 h-3.5" />
                                                        <span className="text-[9px] font-black uppercase tracking-wider">In Kitchen</span>
                                                    </div>
                                                ) : (
                                                    <div className="flex items-center space-x-1.5 text-red-600 bg-red-50 px-3 py-1 rounded-full border border-red-105/50">
                                                        <XCircle className="w-3.5 h-3.5" />
                                                        <span className="text-[9px] font-black uppercase tracking-wider">Out of Stock</span>
                                                    </div>
                                                )}

                                                {cart[item._id] ? (
                                                    <div className="flex items-center gap-2">
                                                        <button
                                                            onClick={() => removeFromCart(item._id)}
                                                            className="w-8 h-8 rounded-xl bg-stone-100 hover:bg-red-50 hover:text-red-650 flex items-center justify-center transition-colors cursor-pointer"
                                                        >
                                                            <Minus className="w-3.5 h-3.5" />
                                                        </button>
                                                        <span className="font-bold text-brand-600 min-w-[1.25rem] text-center text-sm">{cart[item._id]}</span>
                                                        <button
                                                            onClick={() => addToCart(item)}
                                                            className="w-8 h-8 rounded-xl bg-brand-500 text-white hover:bg-brand-600 flex items-center justify-center transition-colors cursor-pointer"
                                                        >
                                                            <Plus className="w-3.5 h-3.5" />
                                                        </button>
                                                    </div>
                                                ) : (
                                                    <Button
                                                        size="sm"
                                                        disabled={!item.isAvailable}
                                                        onClick={() => addToCart(item)}
                                                        className="text-xs"
                                                    >
                                                        <Plus className="w-3.5 h-3.5 mr-1" /> Add to Order
                                                    </Button>
                                                )}
                                            </div>
                                        </div>
                                    </Card>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                );
            })}

            {/* Floating Cart Button */}
            <AnimatePresence>
                {cartCount > 0 && (
                    <motion.button
                        initial={{ opacity: 0, y: 30, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 30, scale: 0.9 }}
                        onClick={() => setShowCart(true)}
                        className="fixed bottom-8 right-8 z-40 flex items-center gap-3 bg-stone-900 border border-stone-800 text-white px-6 py-4 rounded-2xl shadow-2xl hover:bg-brand-600 hover:border-brand-550 transition-all hover:scale-105 active:scale-95 cursor-pointer font-bold"
                    >
                        <ShoppingCart className="w-4 h-4 text-brand-400" />
                        <span className="text-sm">Verify Selection</span>
                        <span className="bg-brand-500 text-white font-black text-xs w-6 h-6 rounded-lg flex items-center justify-center shadow-md">{cartCount}</span>
                    </motion.button>
                )}
            </AnimatePresence>

            {/* Cart / Order Modal */}
            <AnimatePresence>
                {showCart && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/65 backdrop-blur-sm">
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto p-8 border border-stone-200/60 flex flex-col space-y-6 text-left"
                        >
                            <div className="flex justify-between items-center pb-4 border-b border-stone-150">
                                <h2 className="text-xl font-bold text-stone-900 uppercase tracking-wider">Culinary Order Selection</h2>
                                <button onClick={() => setShowCart(false)} className="text-stone-400 hover:text-stone-600 transition-colors cursor-pointer">
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            {/* Cart Items */}
                            <div className="space-y-3">
                                {cartItems.map(({ item, qty }) => (
                                    <div key={item._id} className="flex items-center justify-between p-3.5 bg-stone-50 rounded-xl border border-stone-200/40">
                                        <div>
                                            <p className="font-bold text-stone-900 text-sm uppercase tracking-tight">{item.name}</p>
                                            <p className="text-xs text-stone-400 font-semibold mt-0.5">₹{item.price} × {qty}</p>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <span className="font-black text-brand-650 text-sm">₹{item.price * qty}</span>
                                            <button onClick={() => clearItem(item._id)} className="text-stone-400 hover:text-red-500 transition-colors cursor-pointer">
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="flex justify-between items-center px-1 font-bold text-stone-900 text-base border-t border-stone-100 pt-4">
                                <span className="uppercase text-xs tracking-wider text-stone-400">Total Price Estimate</span>
                                <span className="text-brand-600 text-2xl font-black">₹{totalPrice}</span>
                            </div>

                            {/* Booking Details */}
                            <form onSubmit={handleOrder} className="space-y-4 pt-2 border-t border-stone-100">
                                <h3 className="text-xs font-black text-stone-400 uppercase tracking-widest">Dining details & schedules</h3>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-stone-700 ml-1">Dining Date</label>
                                        <input
                                            type="date"
                                            className="w-full h-11 bg-stone-50 border border-stone-200 rounded-xl px-4 text-sm focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none transition-all"
                                            value={orderForm.date}
                                            onChange={e => setOrderForm({ ...orderForm, date: e.target.value })}
                                            required
                                            min={new Date().toISOString().split('T')[0]}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-stone-700 ml-1">Dining Time</label>
                                        <input
                                            type="time"
                                            className="w-full h-11 bg-stone-50 border border-stone-200 rounded-xl px-4 text-sm focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none transition-all"
                                            value={orderForm.time}
                                            onChange={e => setOrderForm({ ...orderForm, time: e.target.value })}
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2 text-left">
                                    <label className="text-sm font-semibold text-stone-700 ml-1">Guests Allocation Number</label>
                                    <input
                                        type="number"
                                        min="1"
                                        className="w-full h-11 bg-stone-50 border border-stone-200 rounded-xl px-4 text-sm focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none transition-all"
                                        value={orderForm.guests}
                                        onChange={e => setOrderForm({ ...orderForm, guests: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="space-y-2 text-left">
                                    <label className="text-sm font-semibold text-stone-750 ml-1">Culinary Preferences & Allergies (optional)</label>
                                    <textarea
                                        className="w-full h-16 bg-stone-50 border border-stone-200/70 rounded-xl px-4 py-2.5 text-xs focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none transition-all resize-none font-medium"
                                        placeholder="E.g. low salt, wheelchair accessibility..."
                                        value={orderForm.notes}
                                        onChange={e => setOrderForm({ ...orderForm, notes: e.target.value })}
                                    />
                                </div>
                                <div className="flex gap-4 pt-2">
                                    <Button type="button" variant="outline" className="flex-1 h-12 cursor-pointer" onClick={() => setShowCart(false)}>
                                        Go Back
                                    </Button>
                                    <Button type="submit" variant="primary" className="flex-1 h-12 cursor-pointer" disabled={submitting}>
                                        {submitting ? 'Ordering...' : 'Submit Order'}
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

export default Menu;
