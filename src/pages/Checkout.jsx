import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useShop } from '../context/ShopContext';
import { CreditCard, Lock, CheckCircle2, ArrowLeft, ShieldCheck } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export default function Checkout() {
    const { cart, cartTotal, cartCount, clearCart } = useShop();
    const [isProcessing, setIsProcessing] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        cardName: '',
        cardNumber: '',
        expiry: '',
        cvv: ''
    });

    const handlePay = (e) => {
        e.preventDefault();
        setIsProcessing(true);
        // Simulate payment processing
        setTimeout(() => {
            setIsProcessing(false);
            setIsSuccess(true);
            clearCart();
        }, 2500);
    };

    if (cartCount === 0 && !isSuccess) {
        return (
            <div className="min-h-screen pt-32 flex flex-col items-center justify-center px-6">
                <div className="text-center">
                    <h2 className="text-4xl font-black italic uppercase italic tracking-tighter mb-4">YOUR BAG IS EMPTY</h2>
                    <p className="text-slate-500 mb-8 uppercase tracking-widest text-xs font-bold">Add some elite gear before checking out.</p>
                    <Link to="/collections" className="inline-block bg-white text-black font-black px-10 py-5 rounded-2xl hover:bg-indigo-500 hover:text-white transition-all">
                        EXPLORE COLLECTIONS
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen pt-32 pb-24 px-6 relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />

            <div className="max-w-6xl mx-auto relative z-10">
                <div className="mb-12">
                    <Link to="/collections" className="inline-flex items-center gap-2 text-slate-500 hover:text-white transition-colors text-[10px] font-black uppercase tracking-widest">
                        <ArrowLeft className="h-4 w-4" /> BACK TO SHOP
                    </Link>
                    <h1 className="text-5xl font-black italic uppercase italic tracking-tighter mt-4">SECURE CHECKOUT</h1>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Payment Form */}
                    <div className="space-y-10">
                        <div className="bg-white/[0.02] border border-white/5 p-10 rounded-[2.5rem] backdrop-blur-3xl shadow-2xl">
                            <div className="flex items-center gap-3 mb-8 text-indigo-400">
                                <CreditCard className="h-6 w-6" />
                                <h2 className="text-lg font-black uppercase tracking-[0.2em]">PAYMENT METHOD</h2>
                            </div>

                            <form onSubmit={handlePay} className="space-y-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-2">CARDHOLDER NAME</label>
                                    <input
                                        required
                                        type="text"
                                        placeholder="CHAMPION ATHLETE"
                                        className="w-full bg-white/[0.03] border border-white/10 rounded-2xl py-5 px-6 text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all font-bold placeholder:text-white/10"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-2">CARD NUMBER</label>
                                    <div className="relative">
                                        <input
                                            required
                                            type="text"
                                            placeholder="XXXX XXXX XXXX XXXX"
                                            className="w-full bg-white/[0.03] border border-white/10 rounded-2xl py-5 px-6 text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all font-bold placeholder:text-white/10"
                                        />
                                        <Lock className="absolute right-6 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-2">EXPIRY DATE</label>
                                        <input
                                            required
                                            type="text"
                                            placeholder="MM/YY"
                                            className="w-full bg-white/[0.03] border border-white/10 rounded-2xl py-5 px-6 text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all font-bold placeholder:text-white/10 text-center"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-2">CVV</label>
                                        <input
                                            required
                                            type="text"
                                            placeholder="XXX"
                                            className="w-full bg-white/[0.03] border border-white/10 rounded-2xl py-5 px-6 text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all font-bold placeholder:text-white/10 text-center"
                                        />
                                    </div>
                                </div>

                                <button
                                    disabled={isProcessing}
                                    type="submit"
                                    className="w-full bg-white hover:bg-indigo-500 text-black hover:text-white font-black py-6 rounded-2xl transition-all duration-500 shadow-2xl flex items-center justify-center gap-3 disabled:opacity-50"
                                >
                                    {isProcessing ? (
                                        <>
                                            <div className="h-5 w-5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                                            PROCESSING...
                                        </>
                                    ) : (
                                        `PAY $${cartTotal}`
                                    )}
                                </button>
                            </form>

                            <div className="mt-8 flex items-center justify-center gap-3 text-slate-500 opacity-50">
                                <ShieldCheck className="h-4 w-4" />
                                <span className="text-[9px] font-black uppercase tracking-widest">ENCRYPTED 256-BIT SSL PAYMENT</span>
                            </div>
                        </div>
                    </div>

                    {/* Order Summary */}
                    <div className="lg:pl-10">
                        <div className="space-y-8">
                            <h2 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">ORDER SUMMARY</h2>
                            <div className="space-y-6 max-h-[400px] overflow-y-auto pr-4 custom-scrollbar">
                                {cart.map((item) => (
                                    <div key={item.cartId} className="flex gap-6 items-center">
                                        <div className="w-16 h-16 bg-white/5 rounded-xl overflow-hidden border border-white/5">
                                            <img src={item.image} className="w-full h-full object-cover" />
                                        </div>
                                        <div className="flex-1">
                                            <h4 className="text-sm font-black italic uppercase italic tracking-tight text-white">{item.name}</h4>
                                            <p className="text-[10px] font-black uppercase tracking-widest text-indigo-400">{item.category}</p>
                                        </div>
                                        <span className="text-sm font-bold">${item.price}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="pt-8 border-t border-white/5 space-y-4">
                                <div className="flex justify-between items-center text-slate-500">
                                    <span className="text-[10px] font-black uppercase tracking-widest">SUBTOTAL</span>
                                    <span className="text-sm font-bold">${cartTotal}</span>
                                </div>
                                <div className="flex justify-between items-center text-slate-500">
                                    <span className="text-[10px] font-black uppercase tracking-widest">SHIPPING</span>
                                    <span className="text-[10px] font-black tracking-widest text-emerald-500 uppercase">COMPLIMENTARY</span>
                                </div>
                                <div className="flex justify-between items-center pt-4">
                                    <span className="text-xs font-black uppercase tracking-[0.2em] text-white">TOTAL DUE</span>
                                    <span className="text-3xl font-black italic uppercase italic tracking-tighter text-white">${cartTotal}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Success Overlay */}
            <AnimatePresence>
                {isSuccess && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="fixed inset-0 z-[200] bg-slate-950 flex flex-col items-center justify-center p-6 text-center"
                    >
                        <motion.div
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ type: 'spring', delay: 0.2 }}
                        >
                            <CheckCircle2 className="h-24 w-24 text-emerald-500 mb-8 mx-auto stroke-[1.5px]" />
                        </motion.div>
                        <motion.h2
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.4 }}
                            className="text-6xl font-black italic uppercase italic tracking-tighter mb-4"
                        >
                            ORDER CONFIRMED
                        </motion.h2>
                        <motion.p
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.5 }}
                            className="text-slate-500 uppercase tracking-[0.3em] font-bold text-xs mb-12"
                        >
                            Your elite gear is being prepared for dispatch.
                        </motion.p>
                        <motion.div
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.6 }}
                        >
                            <button
                                onClick={() => navigate('/')}
                                className="bg-white text-black font-black px-12 py-5 rounded-2xl hover:bg-indigo-500 hover:text-white transition-all transform hover:scale-105 active:scale-95 shadow-2xl"
                            >
                                BACK TO SHOWROOM
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
