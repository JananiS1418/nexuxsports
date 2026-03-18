import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Search, Menu, User, X, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useShop } from '../context/ShopContext';

export default function Navbar() {
    const location = useLocation();
    const { isLoggedIn, user, logout, cartCount, cart, removeFromCart, cartTotal, searchQuery, setSearchQuery } = useShop();

    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const isCustomizer = location.pathname.includes('/customize/');

    return (
        <>
            <nav className={`fixed top-0 z-[100] w-full transition-all duration-500 ${isCustomizer ? 'bg-transparent' : 'bg-slate-950/80 backdrop-blur-xl border-b border-white/5'}`}>
                <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
                    <Link to="/" className="flex items-center gap-3 group">
                        <motion.div
                            whileHover={{ scale: 1.1, rotate: -5 }}
                            className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500 font-black text-white text-lg shadow-lg shadow-indigo-500/20"
                        >
                            NX
                        </motion.div>
                        <span className="text-2xl font-black tracking-tighter text-white italic uppercase italic">
                            NEXUS<span className="text-indigo-500 group-hover:text-indigo-400 transition-colors">SPORTS</span>
                        </span>
                    </Link>

                    <div className="hidden space-x-12 md:flex">
                        <Link to="/collections" className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 hover:text-white transition-all">Collections</Link>
                        <Link to="/customize/cricket-bat" className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 hover:text-white transition-all">Studio</Link>
                        <Link to="/support" className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 hover:text-white transition-all">Support</Link>
                    </div>

                    <div className="flex items-center gap-6">
                        {/* Search Toggle */}
                        <div className="flex items-center">
                            <AnimatePresence>
                                {isSearchOpen && (
                                    <motion.input
                                        initial={{ width: 0, opacity: 0 }}
                                        animate={{ width: 200, opacity: 1 }}
                                        exit={{ width: 0, opacity: 0 }}
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        placeholder="SEARCH PRODUCTS..."
                                        className="bg-white/5 border border-white/10 rounded-full py-2 px-6 text-[10px] font-black tracking-widest uppercase focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all mr-4"
                                    />
                                )}
                            </AnimatePresence>
                            <button
                                onClick={() => setIsSearchOpen(!isSearchOpen)}
                                className="text-slate-400 hover:text-white transition-colors relative"
                            >
                                {isSearchOpen ? <X className="h-5 w-5" /> : <Search className="h-5 w-5" />}
                            </button>
                        </div>

                        {/* Cart Toggle */}
                        <button
                            onClick={() => setIsCartOpen(true)}
                            className="text-slate-400 hover:text-white transition-colors relative"
                        >
                            <ShoppingBag className="h-5 w-5" />
                            {cartCount > 0 && (
                                <span className="absolute -top-1.5 -right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-indigo-500 text-[10px] font-bold text-white shadow-lg">
                                    {cartCount}
                                </span>
                            )}
                        </button>

                        <div className="h-8 w-[1px] bg-white/10 hidden sm:block" />

                        {/* Auth section */}
                        <div className="hidden sm:flex items-center gap-2">
                            {isLoggedIn ? (
                                <div className="flex items-center gap-4">
                                    <span className="text-[10px] font-black uppercase tracking-widest text-indigo-400 italic">PRO / {user.name}</span>
                                    <button onClick={logout} className="text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-white transition-colors">Sign Out</button>
                                </div>
                            ) : (
                                <Link to="/login" className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors">
                                    <User className="h-5 w-5" />
                                    <span className="text-xs font-black uppercase tracking-widest italic uppercase italic">Login</span>
                                </Link>
                            )}
                        </div>

                        <button className="md:hidden text-slate-400 hover:text-white">
                            <Menu className="h-6 w-6" />
                        </button>
                    </div>
                </div>
            </nav>

            {/* Cart Sidebar */}
            <AnimatePresence>
                {isCartOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsCartOpen(false)}
                            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[200]"
                        />
                        <motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                            className="fixed right-0 top-0 h-full w-full max-w-md bg-slate-950 border-l border-white/5 z-[210] flex flex-col p-10 shadow-2xl"
                        >
                            <div className="flex items-center justify-between mb-12">
                                <div>
                                    <h2 className="text-3xl font-black italic uppercase italic tracking-tighter">EQUIPMENT BAG</h2>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">{cartCount} ITEMS LOADED</p>
                                </div>
                                <button onClick={() => setIsCartOpen(false)} className="p-3 hover:bg-white/5 rounded-full transition-colors">
                                    <X className="h-6 w-6" />
                                </button>
                            </div>

                            <div className="flex-1 overflow-y-auto pr-4 custom-scrollbar">
                                {cart.length === 0 ? (
                                    <div className="h-full flex flex-col items-center justify-center text-center opacity-20">
                                        <ShoppingBag className="h-20 w-20 mb-6" />
                                        <p className="font-black italic uppercase italic tracking-[0.2em]">YOUR BAG IS EMPTY</p>
                                    </div>
                                ) : (
                                    <div className="space-y-6">
                                        {cart.map((item) => (
                                            <div key={item.cartId} className="flex gap-6 group relative">
                                                <div className="w-24 h-24 bg-slate-900 rounded-2xl overflow-hidden border border-white/5 shrink-0">
                                                    <img src={item.image} className="w-full h-full object-cover" crossOrigin="anonymous" />
                                                </div>
                                                <div className="flex-1">
                                                    <h4 className="font-black italic uppercase italic tracking-tight text-white">{item.name}</h4>
                                                    <p className="text-[10px] font-black uppercase tracking-widest text-indigo-400 mt-1">{item.category}</p>
                                                    <div className="mt-4 flex items-center justify-between">
                                                        <span className="text-sm font-bold">{item.price}</span>
                                                        <button
                                                            onClick={() => removeFromCart(item.cartId)}
                                                            className="text-slate-500 hover:text-rose-500 transition-colors"
                                                        >
                                                            <Trash2 className="h-4 w-4" />
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {cartCount > 0 && (
                                <div className="pt-10 mt-10 border-t border-white/5">
                                    <div className="flex justify-between items-center mb-10">
                                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">TOTAL ESTIMATED</span>
                                        <span className="text-3xl font-black italic uppercase italic tracking-tighter">${cartTotal}</span>
                                    </div>
                                    <Link
                                        to="/checkout"
                                        onClick={() => setIsCartOpen(false)}
                                        className="block w-full"
                                    >
                                        <button className="w-full bg-white hover:bg-indigo-500 text-black hover:text-white font-black py-5 rounded-2xl transition-all duration-500 shadow-2xl">
                                            PROCEED TO CHECKOUT
                                        </button>
                                    </Link>
                                </div>
                            )}
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
