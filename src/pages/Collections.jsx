import React from 'react';
import { motion } from 'framer-motion';
import { products } from '../data/products';
import { useShop } from '../context/ShopContext';
import { ShoppingCart, Palette } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProductImage from '../components/ProductImage';

export default function Collections() {
    const { addToCart, searchQuery } = useShop();

    const filteredProducts = products.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="min-h-screen pt-32 pb-24 text-white">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
                    <div>
                        <h1 className="text-6xl font-black italic tracking-tighter uppercase mb-4 italic">ALL COLLECTIONS</h1>
                        <p className="text-slate-400 font-light">Professional-grade equipment. Unlimited potential.</p>
                    </div>
                    <div className="flex gap-4">
                        <span className="text-xs font-black uppercase tracking-widest bg-white/5 px-4 py-2 rounded-full border border-white/10">
                            {filteredProducts.length} ITEMS FOUND
                        </span>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                    {filteredProducts.map((product, index) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05, duration: 0.6 }}
                            className="group relative"
                        >
                            {/* Card Container */}
                            <div className="relative aspect-[4/5] rounded-[3rem] overflow-hidden bg-slate-900/40 border border-white/5 backdrop-blur-sm transition-all duration-700 group-hover:border-indigo-500/30 group-hover:shadow-[0_0_80px_rgba(99,102,241,0.1)]">

                                {/* Image Wrapper */}
                                <Link to={`/customize/${product.id}`} className="absolute inset-0 z-0">
                                    <ProductImage
                                        product={product}
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-full"
                                        imgClassName="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100 group-hover:scale-110 transition-all duration-1000 ease-out"
                                    />
                                    {/* Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
                                </Link>

                                {/* Floating Price Tag */}
                                <div className="absolute top-8 right-8 z-30">
                                    <motion.div
                                        whileHover={{ scale: 1.05 }}
                                        className="bg-white/10 backdrop-blur-2xl border border-white/20 px-4 py-2 rounded-2xl shadow-2xl"
                                    >
                                        <span className="text-sm font-black text-white italic tracking-tight">${product.price}</span>
                                    </motion.div>
                                </div>

                                {/* Content Info */}
                                <div className="absolute inset-x-0 bottom-0 z-30 p-10 flex flex-col items-start gap-4">
                                    <div className="space-y-1">
                                        <p className="text-indigo-400 text-[10px] font-black uppercase tracking-[0.3em] opacity-80 group-hover:opacity-100 transition-opacity">
                                            {product.category}
                                        </p>
                                        <h3 className="text-3xl font-black text-white italic uppercase italic leading-none tracking-tighter group-hover:text-indigo-100 transition-colors">
                                            {product.name}
                                        </h3>
                                    </div>

                                    {/* Actions */}
                                    <div className="w-full flex items-center gap-3 pt-4 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out">
                                        <button
                                            onClick={(e) => {
                                                e.preventDefault();
                                                addToCart(product);
                                            }}
                                            className="flex-1 bg-white hover:bg-indigo-500 text-black hover:text-white font-black py-4 rounded-2xl transition-all duration-500 flex items-center justify-center gap-2 text-xs tracking-widest uppercase"
                                        >
                                            <ShoppingCart className="h-4 w-4" /> ADD TO BAG
                                        </button>
                                        <Link
                                            to={`/customize/${product.id}`}
                                            className="h-[56px] w-[56px] bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl transition-all duration-500 flex items-center justify-center text-white"
                                        >
                                            <Palette className="h-5 w-5" />
                                        </Link>
                                    </div>
                                </div>
                            </div>

                            {/* Decorative Background Glow (Only on hover) */}
                            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500/0 via-indigo-500/20 to-indigo-500/0 rounded-[3.1rem] opacity-0 group-hover:opacity-100 blur-2xl transition-opacity duration-1000 -z-10" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}
