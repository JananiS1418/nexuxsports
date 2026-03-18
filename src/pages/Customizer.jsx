import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { products } from '../data/products';
import { ArrowLeft, Share2, Info } from 'lucide-react';
import ProductViewer from '../components/canvas/ProductViewer';
import Sidebar from '../components/Sidebar';
import { useShop } from '../context/ShopContext';

export default function Customizer() {
    const { id } = useParams();
    const { addToCart } = useShop();
    const product = products.find(p => p.id === id) || products[0];

    // 3D Customization State
    const [color, setColor] = useState('#ffffff');
    const [accentColor, setAccentColor] = useState('#6366f1');
    const [material, setMaterial] = useState('Standard');
    const [stickerEnabled, setStickerEnabled] = useState(true);
    const [stickerText, setStickerText] = useState('NEXUS');

    const handleAddToCart = () => {
        addToCart(product, { color, accentColor, material, stickerEnabled, stickerText });
        alert(`${product.name} added to your gear bag!`);
    };

    return (
        <div className="flex flex-col md:flex-row h-screen w-full bg-[#050505] overflow-hidden pt-16">

            {/* 3D Canvas Area */}
            <div className="relative flex-1 min-h-[50vh] md:min-h-0 bg-gradient-to-b from-indigo-500/5 to-transparent">

                {/* Top Controls Overlay */}
                <div className="absolute top-8 left-8 right-8 z-50 flex justify-between items-start pointer-events-none">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="pointer-events-auto"
                    >
                        <Link
                            to="/collections"
                            className="group flex items-center gap-3 px-6 py-3 bg-white/5 hover:bg-white/10 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] text-white transition-all backdrop-blur-3xl border border-white/10 shadow-2xl"
                        >
                            <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
                            Back to Showroom
                        </Link>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="text-right pointer-events-auto"
                    >
                        <h1 className="text-4xl font-black text-white italic tracking-tighter mb-1 uppercase leading-none">{product.name}</h1>
                        <p className="text-indigo-400 font-bold uppercase tracking-widest text-xs flex items-center justify-end gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 animate-pulse" />
                            Pro Series Edition
                        </p>
                    </motion.div>
                </div>

                {/* 3D Model Display */}
                <div className="absolute inset-0 z-0">
                    <ProductViewer
                        modelType={product.modelType}
                        color={color}
                        accentColor={accentColor}
                        material={material}
                        stickerEnabled={stickerEnabled}
                        stickerText={stickerText}
                        productImage={product.image}
                    />
                </div>

                {/* Interaction HUD & Reference Photo */}
                <div className="absolute bottom-8 left-8 right-8 z-50 flex justify-between items-end pointer-events-none">
                    <div className="flex flex-col gap-4 pointer-events-auto">
                        <button className="w-12 h-12 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center hover:bg-white/10 transition-all group">
                            <Share2 className="h-5 w-5 group-hover:scale-110 transition-transform" />
                        </button>
                        <button className="w-12 h-12 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center hover:bg-white/10 transition-all group">
                            <Info className="h-5 w-5 group-hover:scale-110 transition-transform" />
                        </button>
                    </div>

                    {/* Reference Thumbnail */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="pointer-events-auto group relative"
                    >
                        <div className="absolute -top-10 right-0">
                            <p className="text-[9px] font-black uppercase tracking-[0.2em] text-indigo-400 bg-slate-950/80 px-3 py-1 rounded-full border border-white/5 backdrop-blur-md">
                                DESIGN REFERENCE
                            </p>
                        </div>
                        <div className="w-32 h-32 rounded-3xl overflow-hidden border border-white/10 shadow-2xl transition-all group-hover:w-48 group-hover:h-48 duration-500 bg-slate-900">
                            <img src={product.image} className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-500" />
                        </div>
                    </motion.div>
                </div>

                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
                    <div className="px-6 py-3 bg-indigo-500/10 border border-indigo-500/20 rounded-full backdrop-blur-md">
                        <p className="text-[10px] text-white/50 font-black uppercase tracking-[0.25em]">
                            Orbit <span className="text-indigo-400 mx-2">•</span> Zoom <span className="text-indigo-400 mx-2">•</span> Pan
                        </p>
                    </div>
                </div>
            </div>

            {/* Configuration Sidebar */}
            <motion.div
                initial={{ x: 100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                className="w-full md:w-[480px] h-full bg-slate-950 border-t md:border-t-0 md:border-l border-white/5 shadow-[0_0_100px_rgba(0,0,0,0.8)] z-[60] flex flex-col"
            >
                <Sidebar
                    product={product}
                    color={color}
                    setColor={setColor}
                    accentColor={accentColor}
                    setAccentColor={setAccentColor}
                    material={material}
                    setMaterial={setMaterial}
                    stickerEnabled={stickerEnabled}
                    setStickerEnabled={setStickerEnabled}
                    stickerText={stickerText}
                    setStickerText={setStickerText}
                    onCheckout={handleAddToCart}
                />
            </motion.div>

        </div>
    );
}
