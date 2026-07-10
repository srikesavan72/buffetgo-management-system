import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Card, Button } from '../components/UI/ProfessionalComponents';
import { Calendar, Users, Clock, AlertCircle, XCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';

const MyReservations = () => {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    const fetchReservations = async () => {
      try {
        const config = {
          headers: {
            Authorization: `Bearer ${user.token}`,
          },
        };
        const { data } = await axios.get('http://localhost:5000/api/reservations/my', config);
        setReservations(data);
        setLoading(false);
      } catch (error) {
        toast.error('Failed to load reservations');
        setLoading(false);
      }
    };
    fetchReservations();
  }, [user.token]);

  const cancelReservation = async (id) => {
    if (!window.confirm('Are you sure you want to cancel this reservation?')) return;
    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };
      await axios.put(`http://localhost:5000/api/reservations/${id}/cancel`, {}, config);
      toast.success('Reservation cancelled');
      setReservations(reservations.map(r => r._id === id ? {...r, status: 'cancelled'} : r));
    } catch (error) {
      toast.error('Failed to cancel reservation');
    }
  };

  const getStatusBadge = (status) => {
    const styles = {
      pending: 'bg-amber-50 text-amber-705 border-amber-100',
      confirmed: 'bg-emerald-50 text-emerald-700 border-emerald-100',
      cancelled: 'bg-red-50 text-red-700 border-red-100/60',
      completed: 'bg-stone-105 text-stone-750 border-stone-200'
    };
    return (
      <span className={`px-2.5 py-0.5 border rounded-full text-[9px] font-black uppercase tracking-wider ${styles[status]}`}>
        {status}
      </span>
    );
  };

  if (loading) return (
    <div className="space-y-4 text-left">
      <div className="h-8 w-48 bg-stone-200 animate-pulse rounded-lg shimmer" />
      {[1,2,3].map(i => <div key={i} className="h-24 bg-stone-105 animate-pulse rounded-2xl shimmer" />)}
    </div>
  );

  return (
    <div className="space-y-8 text-left">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-black text-stone-900 tracking-tight">Booking History</h2>
          <p className="text-stone-500 mt-1 font-medium">Verify your table reservation requests, dinner allocations, and past lounge logs.</p>
        </div>
        <Button onClick={() => window.location.href = '/book'} className="cursor-pointer">
          <Calendar className="w-4 h-4 mr-2" />
          Book Table Now
        </Button>
      </div>

      {reservations.length === 0 ? (
        <Card className="p-16 text-center bg-stone-50/40 border-dashed border border-stone-200/80 shadow-none flex flex-col items-center">
          <Calendar className="w-12 h-12 text-stone-300 mb-4" />
          <p className="text-stone-605 font-bold text-lg">No reservations found matching this customer profile.</p>
          <Button variant="outline" className="mt-4 cursor-pointer" onClick={() => window.location.href = '/book'}>
            Book a lounge slot now
          </Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reservations.map((res, idx) => (
            <motion.div
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              key={res._id}
            >
              <Card className="p-6 bg-white border-stone-200/60 hover:border-brand-200 transition-all duration-300 border-l-4 border-l-brand-500 relative">
                <div className="flex justify-between items-start mb-6">
                  <div className="space-y-1">
                    <div className="flex items-center text-stone-900 font-bold text-sm tracking-tight">
                      <Calendar className="w-4 h-4 mr-2 text-brand-650" />
                      {new Date(res.date).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                    </div>
                    <div className="flex items-center text-stone-500 text-xs font-semibold uppercase tracking-wider">
                      <Clock className="w-4 h-4 mr-2 text-stone-400" />
                      {res.time}
                    </div>
                  </div>
                  {getStatusBadge(res.status)}
                </div>

                <div className="grid grid-cols-2 gap-4 py-4 border-t border-stone-100">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-stone-50 text-stone-600 rounded-lg">
                      <Users className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-[9px] uppercase font-black text-stone-400 tracking-wider">Diners Size</p>
                      <p className="text-xs font-bold text-stone-700">{res.guests} Persons</p>
                    </div>
                  </div>
                  {res.tableNumber ? (
                     <div className="flex items-center space-x-3">
                      <div className="p-2 bg-brand-50 text-brand-700 rounded-lg">
                        <AlertCircle className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-[9px] uppercase font-black text-stone-400 tracking-wider">Table Allocated</p>
                        <p className="text-xs font-bold text-stone-700">Table #{res.tableNumber}</p>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-stone-50 text-stone-400 rounded-lg animate-pulse">
                        <AlertCircle className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-[9px] uppercase font-black text-stone-400 tracking-wider">Table Allocated</p>
                        <p className="text-xs font-semibold text-stone-400 italic">Pending assign</p>
                      </div>
                    </div>
                  )}
                </div>

                {res.status === 'pending' && (
                  <div className="mt-6">
                    <Button 
                      variant="outline" 
                      className="w-full text-red-700 bg-red-50/20 hover:bg-red-650 hover:text-white border-red-100 hover:border-red-600 cursor-pointer"
                      onClick={() => cancelReservation(res._id)}
                    >
                      <XCircle className="w-4 h-4 mr-2" />
                      Cancel Booking Request
                    </Button>
                  </div>
                )}
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyReservations;
export { MyReservations };
