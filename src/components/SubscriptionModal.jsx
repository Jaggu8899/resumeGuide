import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, TrendingUp, ShieldCheck, Zap, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const SubscriptionModal = ({ isOpen, onClose, type = "upload" }) => {
    const limits = {
        upload: { title: "Upload Limit Reached", desc: "You've used your 2 free resume uploads." },
        ats: { title: "ATS Limit Reached", desc: "You've used your 2 free ATS optimizations." },
        download: { title: "Download Limit Reached", desc: "You've used your 2 free document downloads." }
    };

    const currentLimit = limits[type] || limits.upload;

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    {/* Backdrop */}
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-dark-main/60 backdrop-blur-md"
                    />

                    {/* Modal Content */}
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="relative bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl overflow-hidden"
                    >
                        <button 
                            onClick={onClose}
                            className="absolute top-6 right-6 p-2 text-slate-400 hover:text-dark-main transition-colors"
                        >
                            <X className="w-6 h-6" />
                        </button>

                        <div className="p-10 pt-12">
                            <div className="flex flex-col items-center text-center">
                                <div className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center mb-8">
                                    <Sparkles className="w-10 h-10 text-primary" />
                                </div>
                                
                                <span className="inline-block py-1.5 px-4 mb-4 text-[10px] font-black bg-primary text-white rounded-full uppercase tracking-[0.2em] shadow-lg shadow-primary/30">
                                    PRO FEATURE
                                </span>
                                
                                <h1 className="text-3xl font-black text-dark-main mb-4 tracking-tight">
                                    {currentLimit.title}
                                </h1>
                                <p className="text-dark-light font-bold mb-10 leading-relaxed italic">
                                    "{currentLimit.desc} Upgrade to Pro for unlimited access and premium insights."
                                </p>

                                <div className="grid grid-cols-1 gap-4 w-full mb-10">
                                    <div className="flex items-center gap-4 p-5 bg-slate-50 rounded-2xl border border-slate-100">
                                        <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                                            <Zap className="w-5 h-5 text-amber-500" />
                                        </div>
                                        <div className="text-left">
                                            <h4 className="text-sm font-black text-dark-main">Unlimited Forever</h4>
                                            <p className="text-xs text-dark-light">Build as many resumes as you need.</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4 p-5 bg-slate-50 rounded-2xl border border-slate-100">
                                        <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                                            <ShieldCheck className="w-5 h-5 text-green-500" />
                                        </div>
                                        <div className="text-left">
                                            <h4 className="text-sm font-black text-dark-main">Premium Templates</h4>
                                            <p className="text-xs text-dark-light">Access all 20+ professional designs.</p>
                                        </div>
                                    </div>
                                </div>

                                <Link 
                                    to="/pricing" 
                                    onClick={onClose}
                                    className="w-full bg-dark-main text-white py-5 rounded-3xl font-black text-sm uppercase tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-slate-900 transition-all shadow-2xl"
                                >
                                    Unlock Everything <ArrowRight className="w-5 h-5" />
                                </Link>
                                
                                <p className="mt-6 text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                    <TrendingUp className="w-3 h-3" /> Join 1,200+ PRO users this month
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default SubscriptionModal;
