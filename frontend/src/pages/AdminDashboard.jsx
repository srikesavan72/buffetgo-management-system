import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Card, Button } from '../components/UI/ProfessionalComponents';
import { motion } from 'framer-motion';
import { 
  Users, 
  Calendar, 
  IndianRupee, 
  Package, 
  TrendingUp, 
  Clock, 
  AlertTriangle, 
  CheckCircle2,
  ChevronRight,
  Download
} from 'lucide-react';
import toast from 'react-hot-toast';

const StatCard = ({ title, value, icon: Icon, color, trend, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, delay }}
  >
    <Card className="p-6 transition-all duration-300 hover:shadow-xl hover:shadow-brand-500/5 group relative overflow-hidden border border-stone-200/50">
      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-stone-50 to-transparent opacity-60 rounded-bl-[4rem]" />
      <div className="flex items-center justify-between mb-4 relative z-10">
        <div className={`p-3 rounded-2xl ${color} bg-opacity-10 text-brand-600 transition-colors`}>
          <Icon className="w-5 h-5" />
        </div>
        {trend && (
          <span className="text-emerald-700 text-xs font-bold flex items-center bg-emerald-50 px-2.5 py-1 rounded-xl border border-emerald-100">
            <TrendingUp className="w-3   h-3 mr-1" />
            {trend}
          </span>
        )}
      </div>
      <h3 className="text-stone-400 text-xs font-bold uppercase tracking-wider relative z-10">{title}</h3>
      <p className="text-3xl font-black text-stone-900 mt-1 relative z-10 tracking-tight">{value}</p>
    </Card>
  </motion.div>
);

const AdminDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const config = {
          headers: {
            Authorization: `Bearer ${user.token}`,
          },
        };
        const { data } = await axios.get('http://localhost:5000/api/dashboard/stats', config);
        setData(data);
        setLoading(false);
      } catch (error) {
        toast.error('Failed to load dashboard data');
        setLoading(false);
      }
    };
    fetchStats();
  }, [user.token]);

  if (loading) return (
    <div className="space-y-6">
      <div className="h-10 w-48 bg-stone-200/60 shimmer" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
         {[1,2,3,4].map(i => <div key={i} className="h-32 bg-stone-200/60 shimmer" />)}
      </div>
    </div>
  );

  const { stats, lowStockItems, recentActivities } = data;

  return (
    <div className="space-y-8 text-left">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black text-stone-900 tracking-tight">System Overview</h1>
          <p className="text-stone-500 mt-1 font-medium">Monitoring buffet performance, culinary operations, and guest satisfaction.</p>
        </div>
        <Button className="shadow-brand-500/10 cursor-pointer">
          <Download className="w-4 h-4 mr-2" />
          Export Insights
        </Button>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Revenue" 
          value={`₹${stats.totalRevenue.toLocaleString()}`} 
          icon={IndianRupee} 
          color="bg-brand-500"
          trend="+12%"
          delay={0.05}
        />
        <StatCard 
          title="Bookings" 
          value={stats.totalReservations} 
          icon={Calendar} 
          color="bg-brand-500"
          trend="+8%"
          delay={0.1}
        />
        <StatCard 
          title="Customers" 
          value={stats.totalCustomers} 
          icon={Users} 
          color="bg-brand-500"
          delay={0.15}
        />
        <StatCard 
          title="Low Stock Warning" 
          value={stats.lowStockCount} 
          icon={Package} 
          color={stats.lowStockCount > 0 ? "bg-red-500" : "bg-stone-500"}
          delay={0.2}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Activity */}
        <div className="lg:col-span-2 space-y-8">
          <Card className="border-none shadow-sm overflow-hidden bg-white">
            <div className="p-6 border-b border-stone-100 flex justify-between items-center bg-white">
              <h2 className="text-lg font-bold text-stone-900 flex items-center">
                <Clock className="w-5 h-5 mr-3 text-brand-500" />
                Live Reservations
              </h2>
              <Button variant="ghost" size="sm" className="text-brand-600 font-bold hover:bg-brand-50 cursor-pointer" onClick={() => window.location.href='/admin-reservations'}>
                Manage All
              </Button>
            </div>
            <div className="divide-y divide-stone-100 bg-white">
              {recentActivities.reservations.length === 0 ? (
                <div className="p-8 text-center text-stone-400 font-medium">No recent reservation entries found.</div>
              ) : (
                recentActivities.reservations.map((res) => (
                  <div key={res._id} className="p-5 hover:bg-stone-50/50 transition-colors flex items-center justify-between group">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center font-black text-lg border border-brand-100/50 group-hover:bg-brand-500 group-hover:text-white transition-all duration-300">
                        {res.user.name[0]}
                      </div>
                      <div>
                        <p className="font-bold text-stone-900 tracking-tight">{res.user.name}</p>
                        <p className="text-xs font-semibold text-stone-500 flex items-center mt-0.5">
                          <Users className="w-3.5 h-3.5 mr-1.5 text-stone-400" /> {res.guests} guests • {new Date(res.date).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <span className={`px-3 py-1 rounded-xl text-[10px] font-black uppercase tracking-widest mr-4 ${
                        res.status === 'confirmed' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' : 
                        res.status === 'pending' ? 'bg-amber-50 text-amber-700 border border-amber-100' : 'bg-stone-100 text-stone-600'
                      }`}>
                        {res.status}
                      </span>
                      <ChevronRight className="w-4 h-4 text-stone-300 group-hover:text-brand-500 group-hover:translate-x-1 transition-all duration-300" />
                    </div>
                  </div>
                ))
              )}
            </div>
          </Card>

          <Card className="border-none shadow-sm overflow-hidden bg-white">
            <div className="p-6 border-b border-stone-100 bg-white">
              <h2 className="text-lg font-bold text-stone-900 flex items-center">
                <CheckCircle2 className="w-5 h-5 mr-3 text-emerald-500" />
                Recent Financials
              </h2>
            </div>
            <div className="p-6 bg-white">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {recentActivities.bills.length === 0 ? (
                  <div className="col-span-2 text-center text-stone-400 py-6 font-medium">No recent invoices discovered.</div>
                ) : (
                  recentActivities.bills.map((bill) => (
                    <div key={bill._id} className="flex items-center justify-between p-4 rounded-2xl bg-stone-50 border border-stone-25 hover:border-brand-200 transition-all duration-300 cursor-default">
                      <div className="flex items-center space-x-3">
                        <div className="p-2.5 bg-white rounded-xl shadow-sm text-stone-600 border border-stone-200">
                          <IndianRupee className="w-4 h-4 text-stone-500" />
                        </div>
                        <div>
                          <p className="text-xs font-black text-stone-900 uppercase tracking-wider">INV-{bill._id.slice(-6).toUpperCase()}</p>
                          <p className="text-[10px] font-bold text-stone-400 uppercase tracking-tight">{bill.user.name}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-black text-stone-900">₹{bill.grandTotal}</p>
                        <p className={`text-[10px] font-black uppercase tracking-tighter ${bill.paymentStatus === 'paid' ? 'text-emerald-600' : 'text-amber-600'}`}>
                          {bill.paymentStatus}
                        </p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </Card>
        </div>

        {/* Sidebar Info */}
        <div className="space-y-8">
          <Card className="p-6 border-none shadow-sm bg-white text-left">
            <h2 className="text-lg font-bold text-stone-900 mb-6 flex items-center">
              <AlertTriangle className="w-5 h-5 mr-3 text-brand-500" />
              Culinary Stock Health
            </h2>
            {lowStockItems.length === 0 ? (
              <div className="text-center py-10">
                <div className="w-16 h-16 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-100">
                    <CheckCircle2 className="w-7 h-7" />
                </div>
                <p className="text-stone-500 font-bold">All pantry items stocked</p>
              </div>
            ) : (
              <div className="space-y-6">
                {lowStockItems.map((item) => (
                  <div key={item._id} className="space-y-2">
                    <div className="flex justify-between text-xs font-bold uppercase tracking-wider">
                      <span className="text-stone-600">{item.itemName}</span>
                      <span className="text-brand-600">{item.quantity} {item.unit} left</span>
                    </div>
                    <div className="w-full bg-stone-100 rounded-full h-2 overflow-hidden">
                      <div 
                        className="bg-brand-500 h-2 rounded-full transition-all duration-1000" 
                        style={{ width: `${Math.min((item.quantity / (item.reorderLevel * 2)) * 100, 100)}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            )}
            <Button variant="outline" className="w-full mt-6 rounded-xl font-bold border-stone-250 cursor-pointer" onClick={() => window.location.href='/inventory'}>
              Full Inventory
            </Button>
          </Card>

          {/* Operational Intelligence Card */}
          <div className="gradient-hero p-8 rounded-[2rem] shadow-2xl relative overflow-hidden group border border-stone-800 text-left">
            <div className="absolute top-0 right-0 -mr-8 -mt-8 w-36 h-36 bg-brand-500/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700"></div>
            <h3 className="text-xl font-black text-stone-100 mb-2 relative z-10 display-serif italic">Operational Intelligence</h3>
            <p className="text-stone-300 text-sm mb-6 leading-relaxed relative z-10 font-medium">There are currently {stats.totalReservations} total bookings active. Table seating analytics are synced.</p>
            <Button variant="primary" className="w-full bg-brand-500 hover:bg-brand-600 border-none relative z-10 cursor-pointer" onClick={() => window.location.href='/admin-analytics'}>
              Real-time Analytics
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
