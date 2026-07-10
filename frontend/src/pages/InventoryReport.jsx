import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Card, Button } from '../components/UI/ProfessionalComponents';
import { FileText, ArrowLeft, Printer, TrendingDown, Package, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const InventoryReport = () => {
    const [reportData, setReportData] = useState(null);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();

    useEffect(() => {
        const fetchReport = async () => {
            try {
                const config = {
                    headers: {
                        Authorization: `Bearer ${user.token}`,
                    },
                };
                const { data } = await axios.get('http://localhost:5000/api/inventory/report', config);
                setReportData(data);
                setLoading(false);
            } catch (err) {
                toast.error('Failed to generate report');
                setLoading(false);
            }
        };

        fetchReport();
    }, [user.token]);

    if (loading) return (
        <div className="flex flex-col items-center justify-center h-64 space-y-4 text-left">
             <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-500"></div>
             <p className="text-stone-500 font-bold uppercase tracking-wider text-xs animate-pulse">Running pantry audits...</p>
        </div>
    );

    const { summary, categorySummary } = reportData;

    return (
        <div className="space-y-8 max-w-5xl mx-auto text-left">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div className="flex items-center space-x-4">
                    <Button variant="outline" size="icon" onClick={() => window.location.href = '/inventory'} className="cursor-pointer">
                        <ArrowLeft className="w-4 h-4" />
                    </Button>
                    <div>
                        <h2 className="text-3xl font-black text-stone-900 tracking-tight">Stock valuation audit</h2>
                        <p className="text-stone-500 mt-1 font-medium">Coordinate inventory audits, safety stocks, category pricing summaries.</p>
                    </div>
                </div>
                <Button onClick={() => window.print()} className="bg-stone-905 hover:bg-stone-850 cursor-pointer">
                    <Printer className="w-4 h-4 mr-2" />
                    Print Summary
                </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="p-6 bg-white border border-stone-200/50 shadow-sm">
                    <p className="text-[9px] font-black text-stone-400 uppercase tracking-widest mb-1">Total Assets</p>
                    <h3 className="text-3xl font-black text-stone-900 tracking-tight">{summary.totalItems}</h3>
                    <p className="text-[10px] text-stone-400 font-bold mt-1 uppercase tracking-wider">Unique Items</p>
                </Card>
                <Card className="p-6 bg-amber-50 border border-amber-100 shadow-none">
                    <p className="text-[9px] font-black text-amber-600 uppercase tracking-widest mb-1">Critical Stock</p>
                    <h3 className="text-3xl font-black text-amber-700 tracking-tight">{summary.lowStockCount}</h3>
                    <p className="text-[10px] text-amber-650 font-black mt-1 uppercase flex items-center tracking-wider">
                        <AlertCircle className="w-3.5 h-3.5 mr-1" /> Reorder Triggered
                    </p>
                </Card>
                <Card className="p-6 bg-red-50 border border-red-100/70 shadow-none">
                    <p className="text-[9px] font-black text-red-600 uppercase tracking-widest mb-1">Depleted Items</p>
                    <h3 className="text-3xl font-black text-red-700 tracking-tight">{summary.outOfStockCount}</h3>
                    <p className="text-[10px] text-red-650 font-black mt-1 uppercase flex items-center tracking-wider">
                        <TrendingDown className="w-3.5 h-3.5 mr-1" /> Critical Restock
                    </p>
                </Card>
                <Card className="p-6 bg-emerald-50 border border-emerald-100/75 shadow-none">
                    <p className="text-[9px] font-black text-emerald-600 uppercase tracking-widest mb-1">Asset Value</p>
                    <h3 className="text-3xl font-black text-emerald-700 tracking-tight">₹{summary.totalValue.toLocaleString()}</h3>
                    <p className="text-[10px] text-emerald-650 font-black mt-1 uppercase flex items-center tracking-wider">
                        ₹ Indian Rupee
                    </p>
                </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <Card className="p-8 bg-white border border-stone-200/50 shadow-sm">
                    <h3 className="text-sm font-black text-stone-900 mb-6 uppercase tracking-wider flex items-center">
                        <Package className="w-5 h-5 mr-3 text-brand-650" />
                        Allocation by Category
                    </h3>
                    <div className="space-y-3">
                        {Object.entries(categorySummary).map(([category, value]) => (
                            <div key={category} className="flex items-center justify-between p-4 bg-stone-50 border border-stone-200/40 rounded-xl hover:border-brand-300 transition-all cursor-default">
                                <span className="text-[10px] font-black text-stone-500 uppercase tracking-wider">{category}</span>
                                <span className="text-xs font-black text-stone-900">₹{value.toLocaleString()}</span>
                            </div>
                        ))}
                    </div>
                </Card>

                <Card className="p-8 bg-brand-500 text-white border-none shadow-brand-500/10 flex flex-col justify-between">
                    <div>
                        <h3 className="text-xl font-bold mb-4 uppercase tracking-wider">Stock Audit intelligence</h3>
                        <p className="text-brand-50 leading-relaxed font-semibold text-sm">
                            The current registry configuration files specify <span className="text-white font-black underline underline-offset-4">{summary.totalItems} distinct assets</span>. 
                            Financially, the cumulative value scales to <span className="text-white font-black">₹{summary.totalValue.toLocaleString()}</span>.
                        </p>
                        <p className="text-brand-50 leading-relaxed font-semibold text-sm mt-4">
                            Auto re-order safety flags are active for <span className="text-white font-black underline underline-offset-4">{summary.lowStockCount} critical items</span> below defined thresholds.
                        </p>
                    </div>
                    <div className="mt-8 pt-8 border-t border-brand-400/50 flex items-center justify-between">
                        <div className="text-[9px] font-black uppercase tracking-widest text-brand-200">Verified System Audit Log #2026</div>
                        <FileText className="w-8 h-8 opacity-20" />
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default InventoryReport;
export { InventoryReport };
