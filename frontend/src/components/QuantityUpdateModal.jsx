import React, { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Button, Input } from './UI/ProfessionalComponents';
import { X } from 'lucide-react';
import toast from 'react-hot-toast';

const QuantityUpdateModal = ({ item, onClose, onRefresh }) => {
    const [action, setAction] = useState('add');
    const [amount, setAmount] = useState(0);
    const { user } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const loadToast = toast.loading('Calculating level changes...');
        try {
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            };

            let newQuantity = item.quantity;
            if (action === 'add') {
                newQuantity += Number(amount);
            } else if (action === 'subtract') {
                newQuantity -= Number(amount);
            } else {
                newQuantity = Number(amount);
            }

            if (newQuantity < 0) {
                toast.error('Quantity cannot be negative', { id: loadToast });
                return;
            }

            await axios.put(`http://localhost:5000/api/inventory/${item._id}`, { quantity: newQuantity }, config);
            toast.success('Pantry stocks verified successfully', { id: loadToast });
            onRefresh();
            onClose();
        } catch (err) {
            toast.error(err.response?.data?.message || err.message, { id: loadToast });
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/65 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8 border border-stone-200/60 flex flex-col space-y-6 animate-in zoom-in-95 duration-300 text-left">
                <div className="flex justify-between items-center pb-4 border-b border-stone-150">
                    <h2 className="text-xl font-bold text-stone-900 uppercase tracking-tight">
                        Increment / Adjust Pantry
                    </h2>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-stone-400 hover:text-stone-700 cursor-pointer" onClick={onClose}>
                        <X className="w-5 h-5" />
                    </Button>
                </div>

                <div className="p-4 bg-stone-50 border border-stone-200/40 rounded-xl space-y-1">
                    <p className="text-[10px] font-black text-stone-400 uppercase tracking-wider">Item Label</p>
                    <p className="font-bold text-stone-900 text-base uppercase tracking-tight">{item.itemName}</p>
                    <p className="text-xs font-semibold text-stone-605 mt-2">
                        Currently Stocked: <span className="text-brand-600 font-extrabold">{item.quantity} {item.unit}</span>
                    </p>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2 text-left">
                        <label className="text-sm font-semibold text-stone-700 ml-1">Calculation Action</label>
                        <div className="relative">
                            <select 
                                value={action} 
                                onChange={(e) => setAction(e.target.value)}
                                className="w-full h-11 bg-white border border-stone-200 rounded-xl px-4 text-sm font-semibold focus:ring-2 focus:ring-brand-500/20 focus:border-brand-505 outline-none appearance-none cursor-pointer"
                            >
                                <option value="add">Add Units (+)</option>
                                <option value="subtract">Deduct Units (-)</option>
                                <option value="set">Overwrite Total (=)</option>
                            </select>
                            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-stone-400 pointer-events-none">▼</span>
                        </div>
                    </div>

                    <Input 
                        label={`Adjustment Amount (${item.unit})`}
                        type="number" 
                        value={amount} 
                        onChange={(e) => setAmount(e.target.value)} 
                        required 
                        min="0"
                    />

                    <div className="pt-4 flex gap-4">
                        <Button type="button" variant="outline" className="flex-1 h-12 cursor-pointer" onClick={onClose}>
                            Go Back
                        </Button>
                        <Button type="submit" variant="primary" className="flex-1 h-12 cursor-pointer">
                            Apply Changes
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default QuantityUpdateModal;
