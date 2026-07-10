import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Card, Button } from '../components/UI/ProfessionalComponents';
import { Package, AlertTriangle, Search, Plus, Trash2, Edit3, Activity, ArrowRightLeft } from 'lucide-react';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';
import InventoryForm from '../components/InventoryForm';
import QuantityUpdateModal from '../components/QuantityUpdateModal';
import { motion } from 'framer-motion';

const Inventory = () => {
    const [inventory, setInventory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isQuantityModalOpen, setIsQuantityModalOpen] = useState(false);
    const [selectedItem, setSelectedItem] = useState(null);
    const [refreshTrigger, setRefreshTrigger] = useState(0);
    const { user } = useAuth();

    const onRefresh = () => setRefreshTrigger(prev => prev + 1);

    useEffect(() => {
        const fetchInventory = async () => {
            try {
                const config = {
                    headers: { Authorization: `Bearer ${user.token}` },
                };
                const { data } = await axios.get('http://localhost:5000/api/inventory', config);
                setInventory(data);
                setLoading(false);
            } catch (error) {
                toast.error('Failed to load inventory');
                setLoading(false);
            }
        };
        fetchInventory();
    }, [user.token, refreshTrigger]);

    const deleteItem = async (id) => {
        if (!window.confirm('Delete this item?')) return;
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            await axios.delete(`http://localhost:5000/api/inventory/${id}`, config);
            toast.success('Item removed');
            setInventory(inventory.filter(item => item._id !== id));
        } catch (error) {
            toast.error('Failed to delete item');
        }
    };

    const handleEditItem = (item) => {
        setSelectedItem(item);
        setIsFormOpen(true);
    };

    const handleAddItem = () => {
        setSelectedItem(null);
        setIsFormOpen(true);
    };

    const handleUpdateQuantity = (item) => {
        setSelectedItem(item);
        setIsQuantityModalOpen(true);
    };

    const filteredItems = inventory.filter(item => 
        item.itemName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) return (
        <div className="space-y-6">
            <div className="h-10 w-48 bg-stone-200 animate-pulse rounded-xl shimmer" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                 {[1,2,3,4].map(i => <div key={i} className="h-32 bg-stone-200 animate-pulse rounded-2xl shimmer" />)}
            </div>
        </div>
    );

    return (
        <div className="space-y-8 text-left">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h2 className="text-3xl font-black text-stone-900 tracking-tight">Pantry & Stock Inventory</h2>
                    <p className="text-stone-500 mt-1 font-medium">Verify stock volume, trigger re-orders, and audit supplier items.</p>
                </div>
                <div className="flex items-center space-x-3 w-full md:w-auto">
                    <Link to="/inventory-report">
                        <Button variant="outline" className="cursor-pointer">
                            <Activity className="w-4 h-4 mr-2 text-stone-605" />
                            View Reports
                        </Button>
                    </Link>
                    <Button onClick={handleAddItem} className="cursor-pointer">
                        <Plus className="w-4 h-4 mr-2" />
                        Add Item
                    </Button>
                </div>
            </div>

            <div className="flex items-center space-x-4">
                 <div className="relative flex-1 max-w-md">
                     <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                     <input 
                        type="text"
                        placeholder="Search items or categories..."
                        className="w-full h-11 bg-white border border-stone-200 rounded-xl pl-10 pr-4 text-sm font-semibold focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none transition-all shadow-sm"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                     />
                 </div>
            </div>

            <Card className="border-stone-200/50 shadow-sm overflow-hidden bg-white">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-stone-50/70 border-b border-stone-150">
                                <th className="px-6 py-4 text-[10px] font-black text-stone-450 uppercase tracking-widest">Item details</th>
                                <th className="px-6 py-4 text-[10px] font-black text-stone-450 uppercase tracking-widest text-center">Category</th>
                                <th className="px-6 py-4 text-[10px] font-black text-stone-450 uppercase tracking-widest text-center">Current Stock</th>
                                <th className="px-6 py-4 text-[10px] font-black text-stone-455 uppercase tracking-widest text-center">Supply Health</th>
                                <th className="px-6 py-4 text-[10px] font-black text-stone-455 uppercase tracking-widest text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-stone-100">
                            {filteredItems.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="px-6 py-12 text-center text-stone-400 font-bold">No pantry logs registered yet.</td>
                                </tr>
                            ) : (
                                filteredItems.map((item) => (
                                    <tr key={item._id} className="hover:bg-stone-50/40 transition-colors group table-row-hover">
                                        <td className="px-6 py-5 text-left">
                                            <div className="flex items-center space-x-3">
                                                <div className="h-10 w-10 bg-brand-50 text-brand-700 rounded-xl flex items-center justify-center border border-brand-100/50">
                                                    <Package className="w-5 h-5" />
                                                </div>
                                                <div>
                                                    <p className="font-bold text-stone-900 group-hover:text-brand-650 transition-colors uppercase text-sm tracking-tight">{item.itemName}</p>
                                                    <p className="text-[10px] font-semibold text-stone-400 uppercase tracking-wider">ID: {item._id.slice(-6).toUpperCase()}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-5 text-center">
                                            <span className="px-2.5 py-1 bg-stone-100 text-stone-750 rounded-lg text-[9px] font-black uppercase tracking-wider">
                                                {item.category}
                                            </span>
                                        </td>
                                        <td className="px-6 py-5 text-center">
                                            <button 
                                                className="inline-flex items-center gap-1.5 font-bold text-stone-900 bg-stone-50 hover:bg-stone-100 border border-stone-200 px-3 py-1 rounded-xl transition-all cursor-pointer text-sm" 
                                                onClick={() => handleUpdateQuantity(item)}
                                                title="Modify item levels"
                                            >
                                                <span>{item.quantity}</span>
                                                <span className="text-stone-400 text-xs font-semibold">{item.unit}</span>
                                                <ArrowRightLeft className="w-3 h-3 text-stone-400" />
                                            </button>
                                        </td>
                                        <td className="px-6 py-5 text-center">
                                            {item.quantity <= item.reorderLevel ? (
                                                <div className="flex justify-center">
                                                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[9px] font-black bg-red-50 text-red-700 border border-red-100 uppercase tracking-wider">
                                                        <AlertTriangle className="w-3.5 h-3.5 mr-1" />
                                                        Low stock warning
                                                    </span>
                                                </div>
                                            ) : (
                                                <div className="flex justify-center">
                                                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[9px] font-black bg-emerald-50 text-emerald-700 border border-emerald-100 uppercase tracking-wider">
                                                        Optimal level
                                                    </span>
                                                </div>
                                            )}
                                        </td>
                                        <td className="px-6 py-5">
                                            <div className="flex justify-end space-x-2">
                                                <Button 
                                                    variant="ghost" 
                                                    size="icon" 
                                                    className="h-8 w-8 text-stone-400 hover:text-brand-600 hover:bg-brand-50 cursor-pointer"
                                                    onClick={() => handleEditItem(item)}
                                                >
                                                    <Edit3 className="w-4 h-4" />
                                                </Button>
                                                <Button 
                                                    variant="ghost" 
                                                    size="icon" 
                                                    className="h-8 w-8 text-stone-400 hover:text-red-650 hover:bg-red-50 cursor-pointer"
                                                    onClick={() => deleteItem(item._id)}
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </Button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </Card>

            {isFormOpen && (
                <InventoryForm 
                    item={selectedItem} 
                    onClose={() => setIsFormOpen(false)} 
                    onRefresh={onRefresh} 
                />
            )}

            {isQuantityModalOpen && (
                <QuantityUpdateModal 
                    item={selectedItem} 
                    onClose={() => setIsQuantityModalOpen(false)} 
                    onRefresh={onRefresh} 
                />
            )}
        </div>
    );
};

export default Inventory;
export { Inventory };
