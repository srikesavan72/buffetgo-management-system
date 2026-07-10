import React from 'react';
import { Card, Badge, Button } from '../components/UI/ProfessionalComponents';
import { MapPin, Phone, Mail, Clock, Navigation, ExternalLink, Camera, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const LocationView = () => {
    const buffetInfo = {
        name: "BuffetGo Signature Lounge",
        address: "123 Gourmet Avenue, Food City, FC 56789",
        phone: "+1 (555) 000-1234",
        email: "hello@buffetgo.com",
        hours: [
            { day: "Monday - Friday", time: "11:00 AM - 10:00 PM" },
            { day: "Saturday - Sunday", time: "10:00 AM - 11:30 PM" }
        ],
        coordinates: { lat: 40.7128, lng: -74.0060 },
        images: [
            "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800",
            "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=800",
            "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=800"
        ]
    };

    return (
        <div className="space-y-8 text-left">
            <div>
                <h1 className="text-3xl font-black text-stone-900 tracking-tight">Our Signature Lounge Location</h1>
                <p className="text-stone-500 mt-1 font-medium">Verify opening frequencies, contact details, and floor mapping zones.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Contact Info & Details */}
                <div className="lg:col-span-1 space-y-6">
                    <Card className="p-6 space-y-6 border-stone-200/50 shadow-sm bg-white">
                        <div className="space-y-1">
                            <h2 className="text-xl font-bold text-stone-900 tracking-tight">{buffetInfo.name}</h2>
                            <p className="text-xs text-brand-600 font-extrabold uppercase tracking-wider">Top Rated Buffet Experience</p>
                        </div>

                        <div className="space-y-4">
                            <div className="flex items-start gap-3">
                                <div className="bg-brand-50 p-2 rounded-xl text-brand-700 border border-brand-100/50">
                                    <MapPin className="w-5 h-5" />
                                </div>
                                <div className="min-w-0">
                                    <p className="text-xs font-black text-stone-400 uppercase tracking-widest leading-none mb-1">Address</p>
                                    <p className="text-xs font-bold text-stone-605 leading-relaxed">{buffetInfo.address}</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <div className="bg-emerald-50 p-2 rounded-xl text-emerald-700 border border-emerald-100/50">
                                    <Phone className="w-5 h-5" />
                                </div>
                                <div className="min-w-0">
                                    <p className="text-xs font-black text-stone-400 uppercase tracking-widest leading-none mb-1">Phone</p>
                                    <p className="text-xs font-bold text-stone-605 leading-relaxed">{buffetInfo.phone}</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <div className="bg-amber-50 p-2 rounded-xl text-amber-700 border border-amber-100/50">
                                    <Mail className="w-5 h-5" />
                                </div>
                                <div className="min-w-0">
                                    <p className="text-xs font-black text-stone-400 uppercase tracking-widest leading-none mb-1">Email Coordinates</p>
                                    <p className="text-xs font-bold text-stone-605 leading-relaxed">{buffetInfo.email}</p>
                                </div>
                            </div>
                        </div>

                        <div className="pt-6 border-t border-stone-150">
                            <h3 className="text-xs font-black text-stone-400 uppercase tracking-widest flex items-center mb-4">
                                <Clock className="w-4 h-4 mr-2 text-brand-500" /> Dining Hours
                            </h3>
                            <div className="space-y-3">
                                {buffetInfo.hours.map((h, i) => (
                                    <div key={i} className="flex justify-between items-center text-xs">
                                        <span className="text-stone-500 font-bold uppercase tracking-wider">{h.day}</span>
                                        <span className="text-stone-900 font-bold">{h.time}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <Button className="w-full shadow-brand-500/5 cursor-pointer">
                            <Navigation className="w-4 h-4 mr-2" /> Get Directions
                        </Button>
                    </Card>

                    {/* Ratings Summary Mock */}
                    <Card className="p-6 bg-stone-950 text-white border-stone-850 shadow-sm">
                        <div className="flex items-center gap-4">
                            <div className="bg-stone-900 p-4 rounded-xl border border-stone-800">
                                <Star className="w-8 h-8 text-[coral] fill-[coral]" />
                            </div>
                            <div>
                                <p className="text-3xl font-black tracking-tight">4.9 / 5.0</p>
                                <p className="text-[10px] text-stone-405 font-bold uppercase tracking-widest">BASED ON 2,400+ GUEST REVIEWS</p>
                            </div>
                        </div>
                    </Card>
                </div>

                {/* Map & Photos */}
                <div className="lg:col-span-2 space-y-6">
                    <Card className="relative h-[400px] bg-stone-100 border border-stone-200/50 shadow-inner group overflow-hidden rounded-2xl">
                        {/* Mock Map Background */}
                        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1200')] bg-cover bg-center opacity-30"></div>
                        <div className="absolute inset-0 bg-brand-500/10 mix-blend-multiply"></div>
                        
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="relative">
                                <div className="absolute -inset-4 bg-brand-600/20 rounded-full animate-ping"></div>
                                <div className="relative bg-brand-500 text-white p-4 rounded-full shadow-2xl shadow-brand-500/50 border border-brand-300/30">
                                    <MapPin className="w-8 h-8" />
                                </div>
                            </div>
                        </div>

                        <div className="absolute bottom-6 left-6 right-6">
                            <div className="bg-white/90 backdrop-blur-md p-4 rounded-xl border border-stone-200/30 shadow-xl flex items-center justify-between">
                                <div>
                                    <p className="text-[9px] font-black text-brand-600 uppercase tracking-widest mb-1">Live coordinates</p>
                                    <p className="text-xs font-bold text-stone-900">{buffetInfo.address}</p>
                                </div>
                                <Button size="sm" variant="secondary" className="cursor-pointer bg-white border border-stone-200 hover:bg-stone-50 h-8 w-8 p-0 flex items-center justify-center">
                                    <ExternalLink className="w-4 h-4 text-stone-600" />
                                </Button>
                            </div>
                        </div>
                    </Card>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {buffetInfo.images.map((img, i) => (
                            <Card key={i} className="group relative h-48 overflow-hidden border-none shadow-md rounded-2xl">
                                <img src={img} alt={`Buffet gallery ${i}`} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                                    <Badge variant="success" className="bg-white/20 backdrop-blur-sm border-white/40 text-white text-[9px] font-black uppercase tracking-wider">
                                        <Camera className="w-3.5 h-3.5 mr-1" /> View Lounge Gallery
                                    </Badge>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LocationView;
export { LocationView };
