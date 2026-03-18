import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { products } from '../data/products';
import { ArrowRight, Sparkles, Trophy, Zap, ShieldCheck } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import ProductImage from '../components/ProductImage';

export default function Home() {
    const { addToCart } = useShop();

    return (
        <div className="bg-slate-950 text-white min-h-screen">
            {/* Dynamic Background Elements */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/10 blur-[120px] rounded-full" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-cyan-600/10 blur-[120px] rounded-full" />
            </div>

            <div className="relative z-10 pt-32 pb-24">
                {/* Hero Section */}
                <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-32">
                    <div className="text-center">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5 }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-bold tracking-widest uppercase mb-10 shadow-[0_0_20px_rgba(99,102,241,0.1)]"
                        >
                            <Trophy className="h-4 w-4" />
                            <span>The Future of Gear</span>
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="text-6xl md:text-8xl font-black tracking-tighter mb-8 leading-none"
                        >
                            LEVEL UP YOUR <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 animate-gradient-x">GAMEPLAY.</span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className="text-xl md:text-2xl text-slate-400 max-w-3xl mx-auto mb-12 font-light leading-relaxed"
                        >
                            Don't just play—dominate. Step into our 3D Studio to customize professional-grade equipment tailored to your unique style and performance needs.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.6 }}
                            className="flex flex-col sm:flex-row items-center justify-center gap-6"
                        >
                            <Link to="/customize/cricket-bat" className="group bg-indigo-500 hover:bg-indigo-600 text-white font-bold px-10 py-5 rounded-2xl transition-all flex items-center gap-3 shadow-[0_10px_40px_-10px_rgba(99,102,241,0.5)] transform hover:-translate-y-1">
                                Explore Studio <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                            </Link>
                            <Link to="/collections" className="px-10 py-5 rounded-2xl border border-white/10 hover:bg-white/5 transition-all font-bold text-white">
                                View Collections
                            </Link>
                        </motion.div>
                    </div>
                </section>

                {/* Benefits Section */}
                <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-32 grid grid-cols-1 md:grid-cols-3 gap-12">
                    {[
                        { icon: Zap, title: "Pro Performance", desc: "Built with elite materials for maximum response and power." },
                        { icon: Sparkles, title: "Real-time 3D", desc: "See your modifications in a stunning 360-degree interactive viewer." },
                        { icon: ShieldCheck, title: "Field-Tested", desc: "Every design is validated by professional athletes for durability." }
                    ].map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.2 }}
                            className="p-8 rounded-3xl bg-white/[0.02] border border-white/5 hover:border-indigo-500/30 transition-colors group"
                        >
                            <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                <item.icon className="h-7 w-7 text-indigo-400" />
                            </div>
                            <h3 className="text-xl font-bold mb-3 uppercase italic italic">{item.title}</h3>
                            <p className="text-slate-400 font-light">{item.desc}</p>
                        </motion.div>
                    ))}
                </section>

                {/* Home Product Grid */}
                <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
                        <div>
                            <h2 className="text-4xl font-black mb-4 tracking-tighter italic italic">ELITE GEAR STUDIO</h2>
                            <p className="text-slate-400 uppercase tracking-widest text-[10px] font-bold opacity-60">Custom Selection</p>
                        </div>
                        <Link to="/collections" className="text-sm font-black uppercase tracking-widest text-indigo-400 hover:text-indigo-300">Browse Full Catalog →</Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {products.slice(0, 3).map((product, index) => (
                            <motion.div
                                key={product.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ y: -10 }}
                                className="group relative"
                            >
                                <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden bg-slate-900 border border-white/5 transition-all group-hover:border-indigo-500/50 group-hover:shadow-[0_20px_50px_-20px_rgba(0,0,0,0.5)]">
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent z-10" />

                                    <ProductImage
                                        product={product}
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-full"
                                        imgClassName="w-full h-full object-cover grayscale brightness-50 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-700 scale-110 group-hover:scale-100"
                                    />

                                    <div className="absolute inset-0 z-20 p-8 flex flex-col justify-end">
                                        <p className="text-indigo-400 text-xs font-bold tracking-widest uppercase mb-2 transform group-hover:-translate-y-2 transition-transform">{product.category}</p>
                                        <h3 className="text-3xl font-black text-white italic italic uppercase mb-2 transform group-hover:-translate-y-2 transition-transform duration-300">{product.name}</h3>
                                        <div className="flex items-center justify-between opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                                            <span className="text-2xl font-black italic">{product.price}</span>
                                            <button
                                                onClick={() => addToCart(product)}
                                                className="bg-white text-black font-black px-6 py-3 rounded-xl hover:bg-indigo-500 hover:text-white transition-all scale-90 group-hover:scale-100"
                                            >
                                                ADD TO BAG
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </section>
            </div>

            <footer className="mt-32 border-t border-white/5 py-20 px-4">
                <div className="max-w-7xl mx-auto flex flex-col items-center gap-8">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-indigo-500 flex items-center justify-center font-black text-xl">NX</div>
                        <span className="text-3xl font-black tracking-tighter italic uppercase italic">NEXUS<span className="text-indigo-500">SPORTS</span></span>
                    </div>
                    <p className="text-slate-500 text-[10px] font-black tracking-widest uppercase">© 2026 NEXUS SPORTS EQUIPMENT STUDIO. ENGINEERED FOR ELITES.</p>
                </div>
            </footer>
        </div>
    );
}
