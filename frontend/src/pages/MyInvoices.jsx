import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Card, Button } from '../components/UI/ProfessionalComponents';
import { FileText, Download, Calendar, CheckCircle2, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';

const MyInvoices = () => {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    const fetchInvoices = async () => {
      try {
        const config = {
          headers: {
            Authorization: `Bearer ${user.token}`,
          },
        };
        const { data } = await axios.get('http://localhost:5000/api/bills/my', config);
        setInvoices(data);
        setLoading(false);
      } catch (error) {
        toast.error('Failed to load invoices');
        setLoading(false);
      }
    };
    fetchInvoices();
  }, [user.token]);

  const downloadPDF = async (invoiceId) => {
    const loadToast = toast.loading('Assembling secure receipt...');
    try {
      const response = await axios({
        url: `http://localhost:5000/api/bills/${invoiceId}/pdf`,
        method: 'GET',
        responseType: 'blob',
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      });

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `invoice-${invoiceId.slice(-6).toUpperCase()}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      toast.success('Invoice archived to downloads', { id: loadToast });
    } catch (error) {
      toast.error('Download failed or server mismatch', { id: loadToast });
    }
  };

  if (loading) return (
    <div className="space-y-6 text-left">
        <div className="h-8 w-48 bg-stone-200 animate-pulse rounded-lg shimmer" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             {[1,2].map(i => <div key={i} className="h-44 bg-stone-205 animate-pulse rounded-2xl shimmer" />)}
        </div>
    </div>
  );

  return (
    <div className="space-y-8 text-left">
      <div>
        <h2 className="text-3xl font-black text-stone-900 tracking-tight">Billing & Invoices</h2>
        <p className="text-stone-500 mt-1 font-medium">Coordinate payment receipts, dining calculations, and archived transaction logs.</p>
      </div>

      {invoices.length === 0 ? (
        <Card className="p-16 text-center bg-stone-50/40 border-dashed border border-stone-200/80 shadow-none flex flex-col items-center">
          <FileText className="w-12 h-12 text-stone-300 mb-4" />
          <p className="text-stone-605 font-bold text-lg">No invoices generated yet.</p>
          <p className="text-stone-400 text-sm max-w-sm mt-1">Receipt entry routes trigger upon dinner session status confirmation.</p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {invoices.map((invoice, idx) => (
            <motion.div
              layout
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              key={invoice._id}
            >
              <Card className="group bg-white border-stone-200/50 hover:border-brand-200 transition-all duration-350">
                 <div className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div className="p-3 bg-brand-50 text-brand-650 rounded-2xl group-hover:bg-brand-500 group-hover:text-white transition-colors duration-300 border border-brand-100/50">
                        <FileText className="w-5 h-5" />
                      </div>
                      {invoice.paymentStatus === 'paid' ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[9px] font-black bg-emerald-50 text-emerald-700 border border-emerald-100 uppercase tracking-wider">
                          <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
                          Paid
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[9px] font-black bg-amber-50 text-amber-705 border border-amber-100 uppercase tracking-wider">
                          <AlertCircle className="w-3.5 h-3.5 mr-1" />
                          Unpaid
                        </span>
                      )}
                    </div>

                    <h3 className="text-lg font-bold text-stone-900 uppercase tracking-tight">Invoice #{invoice._id.slice(-6).toUpperCase()}</h3>
                    
                    <div className="mt-4 space-y-3">
                      <div className="flex items-center text-xs text-stone-500 font-semibold uppercase tracking-wider">
                          <Calendar className="w-4 h-4 mr-2 text-stone-400" />
                          {new Date(invoice.createdAt).toLocaleDateString()}
                      </div>
                      <div className="flex items-center justify-between py-3 border-y border-stone-100/70">
                          <span className="text-xs font-bold text-stone-400 uppercase tracking-wider">Session Total</span>
                          <span className="text-lg font-black text-stone-900">₹{invoice.grandTotal.toLocaleString()}</span>
                      </div>
                    </div>

                    <Button 
                      className="w-full mt-6 space-x-2 cursor-pointer"
                      variant={invoice.paymentStatus === 'paid' ? 'primary' : 'outline'}
                      onClick={() => downloadPDF(invoice._id)}
                    >
                      <Download className="w-4 h-4" />
                      <span>Download Receipt</span>
                    </Button>
                 </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyInvoices;
export { MyInvoices };
