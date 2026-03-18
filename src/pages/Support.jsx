import React from 'react';
import { motion } from 'framer-motion';
import { HelpCircle, MessageSquare, Phone, FileText } from 'lucide-react';

export default function Support() {
    const resources = [
        { icon: HelpCircle, title: "Help Center", desc: "Browsing detailed guides and troubleshooting steps." },
        { icon: MessageSquare, title: "Live Chat", desc: "Connect with our elite support team in real-time." },
        { icon: Phone, title: "Phone Support", desc: "Direct line for professional equipment consulting." },
        { icon: FileText, title: "Warranty Info", desc: "Detailed information on our lifetime performance guarantee." }
    ];

    return (
        <div className="min-h-screen pt-32 pb-24 text-white">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-20">
                    <h1 className="text-6xl font-black italic tracking-tighter uppercase mb-6 italic">SUPPORT STUDIO</h1>
                    <p className="text-slate-400 max-w-2xl mx-auto text-lg font-light">Need assistance with your professional gear? Our specialists are here to ensure your performance never dips.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {resources.map((res, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="p-10 rounded-[2.5rem] bg-white/[0.02] border border-white/5 hover:border-indigo-500/30 transition-all flex items-start gap-8 group"
                        >
                            <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                                <res.icon className="h-8 w-8 text-indigo-400" />
                            </div>
                            <div>
                                <h3 className="text-2xl font-black italic uppercase italic mb-3 tracking-tight">{res.title}</h3>
                                <p className="text-slate-400 font-light leading-relaxed">{res.desc}</p>
                                <button className="mt-6 text-sm font-black uppercase tracking-widest text-indigo-400 hover:text-indigo-300 transition-colors">ACCESS RESOURCE</button>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* FAQ Section Placeholder */}
                <div className="mt-32 p-16 rounded-[3rem] bg-indigo-500/5 border border-indigo-500/10 text-center">
                    <h2 className="text-3xl font-black italic mb-6 italic">COMMON QUESTIONS</h2>
                    <div className="max-w-3xl mx-auto text-left space-y-8">
                        <div className="border-b border-white/5 pb-6">
                            <h4 className="font-bold mb-2">How long does custom equipment take to ship?</h4>
                            <p className="text-slate-400 text-sm">Most custom orders are hand-crafted and shipped within 14-21 business days.</p>
                        </div>
                        <div className="border-b border-white/5 pb-6">
                            <h4 className="font-bold mb-2">Can I return customized gear?</h4>
                            <p className="text-slate-400 text-sm">Since each item is uniquely tailored, we only accept returns for manufacturing defects.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
