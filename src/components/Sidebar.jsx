import React from 'react';
import { motion } from 'framer-motion';
import { Layers, Droplet, ShoppingCart, Shield, Sparkle, Sticker } from 'lucide-react';

const COLORS = [
    '#ffffff', '#1a1a1a', '#e11d48', '#f97316', '#fbbf24',
    '#10b981', '#06b6d4', '#6366f1', '#a855f7', '#ec4899',
    '#d1d5db', '#475569'
];

const FINISHES = [
    { name: 'Standard', desc: 'Natural balanced feel' },
    { name: 'Matte', desc: 'No-glare professional look' },
    { name: 'Glossy', desc: 'High-shine carbon finish' },
    { name: 'Metallic', desc: 'Anodized performance coat' }
];

export default function Sidebar({
    product,
    color,
    setColor,
    accentColor,
    setAccentColor,
    material,
    setMaterial,
    stickerEnabled,
    setStickerEnabled,
    stickerText,
    setStickerText,
    onCheckout
}) {

    return (
        <div className="h-full flex flex-col p-10 overflow-hidden">

            <div className="mb-12">
                <div className="flex items-center gap-2 mb-2">
                    <Sparkle className="h-4 w-4 text-indigo-500" />
                    <span className="text-xs font-black uppercase tracking-[0.3em] text-indigo-500">Configure</span>
                </div>
                <h2 className="text-4xl font-black italic tracking-tighter text-white uppercase italic">STUDIO LAB</h2>
            </div>

            <div className="flex-1 space-y-12 overflow-y-auto pr-2 custom-scrollbar">

                {/* Color Section */}
                <section>
                    <div className="flex items-end justify-between mb-6">
                        <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">I. Primary Surface</h3>
                        <span className="text-[10px] font-mono text-indigo-400">{color}</span>
                    </div>

                    <div className="grid grid-cols-6 gap-4">
                        {COLORS.map(c => (
                            <motion.button
                                key={c}
                                whileHover={{ scale: 1.1, y: -2 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() => setColor(c)}
                                className={`w-12 h-12 rounded-2xl shadow-2xl relative flex items-center justify-center transition-all ${color === c ? 'ring-[3px] ring-indigo-500 ring-offset-[6px] ring-offset-[#050505]' : 'border border-white/10 hover:border-white/30'}`}
                                style={{ backgroundColor: c }}
                            />
                        ))}
                    </div>
                </section>

                {/* Accent / Trim */}
                <section>
                    <div className="flex items-end justify-between mb-6">
                        <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">II. Accent / Trim</h3>
                        <span className="text-[10px] font-mono text-indigo-400">{accentColor}</span>
                    </div>

                    <div className="grid grid-cols-6 gap-4">
                        {COLORS.map(c => (
                            <motion.button
                                key={`accent-${c}`}
                                whileHover={{ scale: 1.1, y: -2 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() => setAccentColor(c)}
                                className={`w-12 h-12 rounded-2xl shadow-2xl relative flex items-center justify-center transition-all ${accentColor === c ? 'ring-[3px] ring-indigo-500 ring-offset-[6px] ring-offset-[#050505]' : 'border border-white/10 hover:border-white/30'}`}
                                style={{ backgroundColor: c }}
                            />
                        ))}
                    </div>
                </section>

                {/* Material Section */}
                <section>
                    <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-500 mb-6">III. Material Integrity</h3>

                    <div className="grid grid-cols-1 gap-3">
                        {FINISHES.map(f => (
                            <button
                                key={f.name}
                                onClick={() => setMaterial(f.name)}
                                className={`group p-5 rounded-[1.5rem] border text-left transition-all duration-300 ${material === f.name
                                    ? 'bg-indigo-500/10 text-white border-indigo-500/50'
                                    : 'bg-white/[0.02] text-slate-400 border-white/5 hover:bg-white/[0.05] hover:border-white/10'
                                    }`}
                            >
                                <div className="flex items-center justify-between mb-1">
                                    <span className="font-black italic uppercase tracking-wider">{f.name}</span>
                                    {material === f.name && <div className="h-1.5 w-1.5 rounded-full bg-indigo-500" />}
                                </div>
                                <p className="text-[10px] uppercase tracking-widest opacity-60 font-medium">{f.desc}</p>
                            </button>
                        ))}
                    </div>
                </section>

                {/* Sticker / Label */}
                <section>
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">IV. Sticker / Label</h3>
                        <button
                            onClick={() => setStickerEnabled(!stickerEnabled)}
                            className={`px-3 py-1 rounded-lg border text-[10px] font-black uppercase tracking-widest transition-all ${stickerEnabled ? 'bg-indigo-500/10 text-white border-indigo-500/40' : 'bg-white/[0.02] text-slate-400 border-white/5 hover:bg-white/[0.05]'}`}
                        >
                            {stickerEnabled ? 'ON' : 'OFF'}
                        </button>
                    </div>

                    <div className={`p-5 rounded-[1.5rem] border transition-all ${stickerEnabled ? 'bg-white/[0.02] border-white/5' : 'bg-white/[0.01] border-white/5 opacity-60'}`}>
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-10 h-10 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20">
                                <Sticker className="h-5 w-5 text-indigo-400" />
                            </div>
                            <div className="flex-1">
                                <div className="text-xs font-black uppercase tracking-widest text-white">Front Decal</div>
                                <div className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Name + finish tag</div>
                            </div>
                        </div>

                        <input
                            value={stickerText}
                            onChange={(e) => setStickerText(e.target.value)}
                            disabled={!stickerEnabled}
                            placeholder="e.g. NEXUS / Janani"
                            className="w-full bg-black/40 border border-white/10 focus:border-indigo-500/40 outline-none rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-600"
                        />
                        <div className="mt-3 text-[10px] uppercase tracking-widest text-slate-500 font-bold">
                            Tip: Keep it short for a clean sticker.
                        </div>
                    </div>
                </section>

                {/* Features / Details */}
                <section className="p-6 rounded-3xl bg-indigo-500/5 border border-indigo-500/10">
                    <div className="flex items-center gap-3 mb-4">
                        <Shield className="h-4 w-4 text-indigo-400" />
                        <span className="text-[10px] font-black uppercase tracking-widest">Lifetime Warranty</span>
                    </div>
                    <p className="text-[10px] text-slate-500 leading-relaxed uppercase tracking-widest font-bold">
                        Elite series products come with certified performance tags and unique blockchain authentication certificates.
                    </p>
                </section>

            </div>

            {/* Footer / Checkout Button */}
            <div className="pt-10 mt-10 border-t border-white/5">
                <div className="flex justify-between items-center mb-8">
                    <div className="flex flex-col">
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">ESTIMATED TOTAL</span>
                        <span className="text-3xl font-black text-white italic">{product.price}</span>
                    </div>
                    <div className="text-[10px] font-bold text-slate-500 bg-white/5 px-3 py-1 rounded-lg">VAT INCL.</div>
                </div>

                <button
                    onClick={onCheckout}
                    className="group w-full bg-white hover:bg-indigo-500 text-black hover:text-white font-black py-6 rounded-2xl shadow-2xl transition-all duration-500 flex items-center justify-center gap-4 transform active:scale-95"
                >
                    <ShoppingCart className="h-5 w-5 group-hover:scale-110 transition-transform" />
                    <span className="uppercase tracking-[0.2em] text-sm">ADD TO GEAR BAG</span>
                </button>
            </div>

        </div>
    );
}
