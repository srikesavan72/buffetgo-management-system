import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Card, Button } from '../components/UI/ProfessionalComponents';
import { CheckCircle2, XCircle, Clock, Users, Calendar, Filter, Search } from 'lucide-react';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';

const AdminReservations = () => {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchReservations = async () => {
      try {
        const config = {
          headers: {
            Authorization: `Bearer ${user.token}`,
          },
        };
        const { data } = await axios.get('http://localhost:5000/api/reservations', config);
        setReservations(data);
        setLoading(false);
      } catch (error) {
        toast.error('Failed to load reservations');
        setLoading(false);
      }
    };
    fetchReservations();
  }, [user.token]);

  const updateStatus = async (id, status) => {
    let tableNumber = '';
    if (status === 'confirmed') {
      tableNumber = prompt('Assigned Table Number (optional):');
    }
    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };
      await axios.put(`http://localhost:5000/api/reservations/${id}/status`, { status, tableNumber }, config);
      toast.success(`Reservation status updated to ${status}`);
      setReservations(reservations.map(r => r._id === id ? {...r, status, tableNumber} : r));
    } catch (error) {
      toast.error('Update failed');
    }
  };

  const filteredReservations = reservations.filter(res => 
    res.user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    res.status.includes(searchTerm.toLowerCase())
  );

  const getStatusBadge = (status) => {
    const styles = {
      pending: 'bg-amber-50 text-amber-700 border-amber-100',
      confirmed: 'bg-emerald-50 text-emerald-700 border-emerald-100',
      cancelled: 'bg-red-50 text-red-700 border-red-100',
      completed: 'bg-stone-105 text-stone-705 border-stone-200'
    };
    return (
      <span className={`px-2.5 py-0.5 border rounded-full text-[10px] font-bold uppercase tracking-wider ${styles[status]}`}>
        {status}
      </span>
    );
  };

  if (loading) return (
    <div className="space-y-6">
      <div className="h-10 w-64 bg-stone-200 animate-pulse rounded-xl shimmer" />
      {[1,2,3,4,5].map(i => <div key={i} className="h-16 bg-stone-100 animate-pulse rounded-2xl shimmer" />)}
    </div>
  );

  return (
    <div className="space-y-8 text-left">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-black text-stone-900 tracking-tight">Diner Reservations</h2>
          <p className="text-stone-500 mt-1 font-medium">Coordinate table allocations, approval parameters, and completed sessions.</p>
        </div>
        <div className="flex items-center space-x-3 w-full md:w-auto">
           <div className="relative flex-1 md:w-64">
             <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
             <input 
              type="text"
              placeholder="Filter by customer name..."
              className="w-full h-11 bg-white border border-stone-200 rounded-xl pl-10 pr-4 text-sm font-medium focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
             />
           </div>
           <Button variant="outline" size="icon" className="cursor-pointer">
             <Filter className="w-4 h-4 text-stone-500" />
           </Button>
        </div>
      </div>

      <Card className="overflow-hidden border-stone-200/60 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-stone-50/70 border-b border-stone-150">
                <th className="px-6 py-4 text-[10px] font-black text-stone-450 uppercase tracking-widest">Customer Profile</th>
                <th className="px-6 py-4 text-[10px] font-black text-stone-455 uppercase tracking-widest">Schedule Info</th>
                <th className="px-6 py-4 text-[10px] font-black text-stone-455 uppercase tracking-widest text-center">Guest Count</th>
                <th className="px-6 py-4 text-[10px] font-black text-stone-455 uppercase tracking-widest">Seating Status</th>
                <th className="px-6 py-4 text-[10px] font-black text-stone-455 uppercase tracking-widest text-right">Operational Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {filteredReservations.length === 0 ? (
                <tr>
                  <td colSpan="5" className="px-6 py-12 text-center text-stone-400 font-bold">No reservations found matching the filters.</td>
                </tr>
              ) : (
                filteredReservations.map((res) => (
                  <motion.tr 
                    layout
                    key={res._id} 
                    className="hover:bg-stone-50/40 transition-colors group table-row-hover"
                  >
                    <td className="px-6 py-5">
                      <div className="flex items-center space-x-3">
                        <div className="h-10 w-10 bg-brand-50 text-brand-700 rounded-xl flex items-center justify-center font-black text-sm border border-brand-100">
                          {res.user.name[0]}
                        </div>
                        <div>
                          <p className="font-bold text-stone-900 group-hover:text-brand-600 transition-colors tracking-tight">{res.user.name}</p>
                          <p className="text-xs text-stone-400 font-medium">{res.user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <div>
                        <div className="flex items-center text-sm font-semibold text-stone-700">
                          <Calendar className="w-3.5 h-3.5 mr-2 text-stone-400" />
                          {new Date(res.date).toLocaleDateString()}
                        </div>
                        <div className="flex items-center text-xs text-stone-500 mt-1 font-medium">
                          <Clock className="w-3.5 h-3.5 mr-2 text-stone-400" />
                          {res.time}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-center">
                      <div className="inline-flex items-center text-sm font-bold text-stone-700 bg-stone-50 px-2.5 py-1 rounded-lg border border-stone-200/50">
                        <Users className="w-3.5 h-3.5 mr-1.5 text-stone-450" />
                        {res.guests}
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex flex-col items-start gap-1">
                        {getStatusBadge(res.status)}
                        {res.tableNumber && (
                          <span className="text-[9px] font-black text-brand-600 uppercase tracking-widest bg-brand-50 px-1.5 py-0.5 rounded border border-brand-100">Table: {res.tableNumber}</span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex justify-end space-x-2">
                         {res.status === 'pending' && (
                           <>
                            <Button 
                              variant="secondary" 
                              size="sm" 
                              className="bg-emerald-50 text-emerald-700 hover:bg-emerald-600 hover:text-white border border-emerald-100 hover:border-emerald-600 cursor-pointer"
                              onClick={() => updateStatus(res._id, 'confirmed')}
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
                              Approve
                            </Button>
                            <Button 
                              variant="secondary" 
                              size="sm" 
                              className="bg-red-50 text-red-700 hover:bg-red-600 hover:text-white border border-red-100/60 hover:border-red-600 cursor-pointer"
                              onClick={() => updateStatus(res._id, 'cancelled')}
                            >
                              <XCircle className="w-3.5 h-3.5 mr-1" />
                              Reject
                            </Button>
                           </>
                         )}
                         {res.status === 'confirmed' && (
                            <Button 
                              variant="primary" 
                              size="sm" 
                              className="bg-brand-500 text-white cursor-pointer"
                              onClick={() => updateStatus(res._id, 'completed', res.tableNumber)}
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
                              Conclude Session
                            </Button>
                         )}
                      </div>
                    </td>
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default AdminReservations;
export { AdminReservations };
