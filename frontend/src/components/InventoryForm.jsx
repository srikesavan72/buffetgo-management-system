import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Button, Input } from './UI/ProfessionalComponents';
import { X } from 'lucide-react';
import toast from 'react-hot-toast';

const InventoryForm = ({ item, onClose, onRefresh }) => {
    const [formData, setFormData] = useState({
        itemName: '',
        category: '',
        quantity: 0,
        unit: '',
        reorderLevel: 10,
        pricePerUnit: 0,
        supplier: {
            name: '',
            contact: '',
            email: '',
            address: ''
        }
    });

    const { user } = useAuth();

    useEffect(() => {
        if (item) {
            setFormData(item);
        }
    }, [item]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name.startsWith('supplier.')) {
            const supplierField = name.split('.')[1];
            setFormData({
                ...formData,
                supplier: {
                    ...formData.supplier,
                    [supplierField]: value
                }
            });
        } else {
            setFormData({ ...formData, [name]: value });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const loadToast = toast.loading(item ? 'Updating database...' : 'Saving new entry...');
        try {
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            };

            if (item) {
                await axios.put(`http://localhost:5000/api/inventory/${item._id}`, formData, config);
                toast.success('Inventory item updated', { id: loadToast });
            } else {
                await axios.post('http://localhost:5000/api/inventory', formData, config);
                toast.success('Inventory item saved', { id: loadToast });
            }
            onRefresh();
            onClose();
        } catch (err) {
            toast.error(err.response?.data?.message || err.message, { id: loadToast });
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/65 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto p-8 border border-stone-200/60 flex flex-col space-y-6 animate-in zoom-in-95 duration-300 text-left">
                <div className="flex justify-between items-center pb-4 border-b border-stone-150">
                    <h2 className="text-xl font-bold text-stone-900 uppercase tracking-wider">
                        {item ? 'Refine Item details' : 'New Pantry Item'}
                    </h2>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-stone-400 hover:text-stone-700 cursor-pointer" onClick={onClose}>
                        <X className="w-5 h-5" />
                    </Button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <Input 
                        label="Stock Item Name"
                        name="itemName"
                        placeholder="e.g. Basmati Rice"
                        value={formData.itemName}
                        onChange={handleChange}
                        required
                    />

                    <div className="space-y-2 text-left">
                        <label className="text-sm font-semibold text-stone-750 ml-1">Category Route</label>
                        <div className="relative">
                            <select 
                                name="category"
                                className="w-full h-11 bg-white border border-stone-200 rounded-xl px-4 text-sm font-semibold focus:ring-2 focus:ring-brand-500/20 focus:border-brand-505 outline-none appearance-none transition-all cursor-pointer"
                                value={formData.category} 
                                onChange={handleChange}
                                required
                            >
                                <option value="">Select Category</option>
                                <option value="Groceries">Groceries</option>
                                <option value="Vegetables">Vegetables</option>
                                <option value="Dairy">Dairy</option>
                                <option value="Beverages">Beverages</option>
                                <option value="Meats">Meats</option>
                                <option value="Spices">Spices</option>
                                <option value="Others">Others</option>
                            </select>
                            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-stone-400 pointer-events-none">▼</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <Input 
                            label="Initial Quantity"
                            type="number"
                            name="quantity"
                            placeholder="0"
                            value={formData.quantity}
                            onChange={handleChange}
                            required
                        />
                        <Input 
                            label="Unit Denomination"
                            name="unit"
                            placeholder="kg, liters, boxes etc."
                            value={formData.unit}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <Input 
                            label="Reorder Safety Threshold"
                            type="number"
                            name="reorderLevel"
                            placeholder="10"
                            value={formData.reorderLevel}
                            onChange={handleChange}
                            required
                        />
                        <Input 
                            label="Unit Valuation Price (₹)"
                            type="number"
                            name="pricePerUnit"
                            placeholder="0.00"
                            value={formData.pricePerUnit}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="border-t border-stone-150 pt-5 space-y-4">
                        <h3 className="text-xs font-black text-stone-400 uppercase tracking-widest">Supplier contact parameter</h3>
                        
                        <Input 
                            label="Supplier Merchant Name"
                            name="supplier.name"
                            placeholder="e.g. Apex Whole Foods"
                            value={formData.supplier?.name || ''}
                            onChange={handleChange}
                            required
                        />

                        <div className="grid grid-cols-2 gap-4">
                            <Input 
                                label="Contact Phone"
                                name="supplier.contact"
                                placeholder="Phone number"
                                value={formData.supplier?.contact || ''}
                                onChange={handleChange}
                            />
                            <Input 
                                label="Email coordinates"
                                type="email"
                                name="supplier.email"
                                placeholder="supplier@example.com"
                                value={formData.supplier?.email || ''}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="space-y-2 text-left">
                             <label className="text-sm font-semibold text-stone-700 ml-1">Supplier Warehouse Address</label>
                             <textarea 
                                name="supplier.address"
                                className="w-full h-20 bg-white border border-stone-200 rounded-xl px-4 py-2.5 text-xs focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none transition-all resize-none font-medium text-stone-700"
                                placeholder="Warehouse location directions..."
                                value={formData.supplier?.address || ''}
                                onChange={handleChange}
                             />
                        </div>
                    </div>

                    <div className="pt-4 flex gap-4">
                        <Button type="button" variant="outline" className="flex-1 h-12 cursor-pointer" onClick={onClose}>
                            Go Back
                        </Button>
                        <Button type="submit" variant="primary" className="flex-1 h-12 cursor-pointer">
                            {item ? 'Save Details' : 'Register Item'}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default InventoryForm;
