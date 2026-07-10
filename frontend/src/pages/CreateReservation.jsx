import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Button, Input, Card } from '../components/UI/ProfessionalComponents';
import { Clock, ArrowRight, Utensils } from 'lucide-react';
import toast from 'react-hot-toast';

const CreateReservation = () => {
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [guests, setGuests] = useState(1);
    const [loading, setLoading] = useState(false);
    
    const { user } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        const loadToast = toast.loading('Booking your dining experience...');
        try {
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            };
            await axios.post('http://localhost:5000/api/reservations', { date, time, guests }, config);
            toast.success('Table booked successfully!', { id: loadToast });
            navigate('/my-reservations');
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to book reservation', { id: loadToast });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto text-left">
            <div className="text-center mb-8 flex flex-col items-center">
                <div className="w-16 h-16 bg-gradient-to-br from-brand-400 to-brand-650 rounded-2xl flex items-center justify-center mb-4 shadow-xl shadow-brand-500/15 border border-brand-300/20">
                    <Utensils className="text-white w-8 h-8" />
                </div>
                <h2 className="text-3xl font-black text-stone-900 tracking-tight">Book a Lounge Table</h2>
                <p className="text-stone-500 mt-2 font-medium">Reserve your high-end dining table and custom seating arrangements.</p>
            </div>

            <Card className="p-8 md:p-10 shadow-sm border border-stone-200/50 bg-white">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Input 
                            label="Dining Date"
                            type="date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            required
                            min={new Date().toISOString().split('T')[0]}
                            className="bg-white border-stone-200 focus:ring-brand-500/20 focus:border-brand-505"
                        />
                        <Input 
                            label="Arrival Time"
                            type="time"
                            value={time}
                            onChange={(e) => setTime(e.target.value)}
                            required
                            className="bg-white border-stone-200 focus:ring-brand-500/20 focus:border-brand-505"
                        />
                    </div>

                    <div className="space-y-3">
                        <label className="text-sm font-semibold text-stone-750 ml-1">Number of Guests</label>
                        <div className="flex flex-wrap gap-2 p-1 bg-stone-50 rounded-xl border border-stone-200/50 w-fit">
                            {[1, 2, 4, 6, 8, 10].map(num => (
                                <button
                                    key={num}
                                    type="button"
                                    onClick={() => setGuests(num)}
                                    className={`
                                        px-4 py-2 rounded-lg text-xs font-black transition-all cursor-pointer uppercase tracking-wider
                                        ${guests === num ? 'bg-white text-brand-650 shadow-sm border border-stone-150' : 'text-stone-400 hover:text-stone-700'}
                                    `}
                                >
                                    {num}
                                </button>
                            ))}
                        </div>
                        <p className="text-[10px] text-stone-400 font-bold uppercase tracking-wider ml-1">For groups larger than 10, contact our concierge line directly.</p>
                    </div>

                    <div className="pt-4 border-t border-stone-150">
                        <div className="bg-brand-50/40 p-4 rounded-xl border border-brand-100/50 mb-6 flex items-start">
                            <Clock className="w-5 h-5 text-brand-700 mr-3 mt-0.5" />
                            <div>
                                <p className="text-xs font-black text-brand-900 uppercase tracking-wider">Late Arrival Buffer Policy</p>
                                <p className="text-xs text-brand-700 mt-1 leading-relaxed font-semibold">Please check in 15 minutes prior to your time. Reservations are held for a maximum of 30 minutes before release.</p>
                            </div>
                        </div>

                        <Button 
                            type="submit" 
                            className="w-full h-14 text-sm cursor-pointer shadow-brand-500/5"
                            disabled={loading}
                        >
                            {loading ? 'Booking...' : (
                                <span className="flex items-center justify-center font-bold">
                                    Confirm Reservation <ArrowRight className="ml-2 w-5 h-5" />
                                </span>
                            )}
                        </Button>
                    </div>
                </form>
            </Card>
        </div>
    );
};

export default CreateReservation;
export { CreateReservation };
