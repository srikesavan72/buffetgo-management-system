import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, AreaChart, Area
} from 'recharts';
import { TrendingUp, Users, Calendar, Package, Download } from 'lucide-react';
import { Card, Button } from '../components/UI/ProfessionalComponents';
import toast from 'react-hot-toast';

const Analytics = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const config = {
          headers: {
            Authorization: `Bearer ${user.token}`,
          },
        };
        const { data } = await axios.get('http://localhost:5000/api/dashboard/analytics', config);
        setData(data);
        setLoading(false);
      } catch (error) {
        toast.error('Could not load analytics data');
        setLoading(false);
      }
    };
    fetchAnalytics();
  }, [user.token]);

  if (loading) return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 text-left">
       {[1,2,3,4].map(i => <div key={i} className="h-80 bg-stone-105 animate-pulse rounded-3xl shimmer" />)}
    </div>
  );

  const COLORS = ['#ea580c', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

  return (
    <div className="space-y-8 text-left">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black text-stone-900 tracking-tight m-0">Business Intelligence</h1>
          <p className="text-stone-500 mt-1 font-medium">Coordinate financial calculations, booking frequencies, and pantry audit analytics.</p>
        </div>
        <div className="flex items-center space-x-3 w-full md:w-auto">
            <Button variant="outline" className="cursor-pointer">
                <Download className="w-4 h-4 mr-2" />
                Raw Data
            </Button>
            <Button className="bg-stone-900 hover:bg-stone-850 cursor-pointer">
                Weekly Summary
            </Button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Revenue Trend */}
        <Card className="p-8 bg-white border border-stone-200/50 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xs font-black text-stone-400 uppercase tracking-widest flex items-center">
              <TrendingUp className="w-5 h-5 mr-3 text-emerald-600" />
              Revenue Performance
            </h2>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data.trends}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ea580c" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#ea580c" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f5f5f4" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#78716c', fontSize: 10, fontWeight: 700}} dy={15} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#78716c', fontSize: 10, fontWeight: 700}} />
                <Tooltip 
                  contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.05)', padding: '12px'}}
                />
                <Area type="monotone" dataKey="revenue" stroke="#ea580c" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" name="Revenue (₹)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Monthly Reservation Count */}
        <Card className="p-8 bg-white border border-stone-200/50 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xs font-black text-stone-400 uppercase tracking-widest flex items-center">
              <Calendar className="w-5 h-5 mr-3 text-brand-650" />
              Booking Volume
            </h2>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.trends}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f5f5f4" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#78716c', fontSize: 10, fontWeight: 700}} dy={15} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#78716c', fontSize: 10, fontWeight: 700}} />
                <Tooltip 
                  cursor={{fill: '#fafaf9'}}
                  contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.05)'}}
                />
                <Bar dataKey="reservations" fill="#ea580c" radius={[6, 6, 0, 0]} name="Reservations" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Inventory Distribution */}
        <Card className="p-8 bg-white border border-stone-200/50 shadow-sm">
          <h2 className="text-xs font-black text-stone-400 uppercase tracking-widest mb-8 flex items-center">
            <Package className="w-5 h-5 mr-3 text-amber-600" />
            Stock Composition
          </h2>
          <div className="h-80 flex flex-col md:flex-row items-center">
            <div className="w-full md:w-1/2 h-full">
                <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                    data={data.inventory.length > 0 ? data.inventory : [{name: 'Empty', value: 1}]}
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={8}
                    dataKey="value"
                    >
                    {data.inventory.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} cornerRadius={4} />
                    ))}
                    </Pie>
                    <Tooltip />
                </PieChart>
                </ResponsiveContainer>
            </div>
            <div className="w-full md:w-1/2 grid grid-cols-1 gap-3 mt-4 md:mt-0 pl-0 md:pl-8">
              {data.inventory.map((item, index) => (
                <div key={item.name} className="flex items-center justify-between p-3 bg-stone-50 border border-stone-200/50 rounded-xl">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 rounded-full shadow-sm" style={{backgroundColor: COLORS[index % COLORS.length]}}></div>
                    <span className="text-[10px] font-black text-stone-700 uppercase tracking-wider">{item.name}</span>
                  </div>
                  <span className="text-xs font-black text-stone-900">{item.value} units</span>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Popular Menu Items */}
        <Card className="p-8 bg-white border border-stone-200/50 shadow-sm">
          <h2 className="text-xs font-black text-stone-400 uppercase tracking-widest mb-8 flex items-center">
            <Users className="w-5 h-5 mr-3 text-amber-500" />
            Gastronomy Preferences
          </h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart layout="vertical" data={data.popularMenuItems}>
                <XAxis type="number" hide />
                <YAxis type="category" dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#78716c', fontSize: 10, fontWeight: 700}} width={120} />
                <Tooltip 
                  contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.05)'}}
                />
                <Bar dataKey="value" fill="#ea580c" radius={[0, 6, 6, 0]} name="Popularity Score" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Analytics;
export { Analytics };
