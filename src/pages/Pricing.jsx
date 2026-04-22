import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Zap, Crown, Rocket, ArrowRight, Sparkles, ChevronRight, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Pricing = () => {
    const [isAnnual, setIsAnnual] = useState(false);
    const { user, subscribe } = useAuth();
    const navigate = useNavigate();

    const handleSubscribe = (plan) => {
        const fullPlanName = `${plan} ${isAnnual ? 'Annual' : 'Monthly'}`;
        subscribe(fullPlanName);
        alert(`Successfully subscribed to ${fullPlanName}! Welcome to the Elite club.`);
        navigate('/dashboard');
    };

    const tiers = [
        {
            name: "Free",
            tagline: "PERFECT FOR QUICK RESUME BUILDING",
            monthlyPrice: "0",
            annualPrice: "0",
            icon: <Zap className="w-6 h-6 text-amber-500" />,
            color: "amber",
            features: [
                "Generate two resumes with AI",
                "Manual resume creation",
                "10 free resume templates",
                "2 free ATS score checks",
                "Two cover letter generations",
                "Two free downloads (resume and cover letter)"
            ],
            cta: "CURRENT PLAN",
            current: true,
            bgColor: "bg-amber-50/50",
            borderColor: "border-amber-200"
        },
        {
            name: "Premium",
            periodSuffix: isAnnual ? "Annual" : "Monthly",
            tagline: "STEP UP YOUR PROFESSIONAL PRESENCE",
            monthlyPrice: "189",
            annualPrice: "1788",
            effectiveMonthly: "149",
            icon: <Crown className="w-6 h-6 text-blue-500" />,
            color: "blue",
            features: [
                "Unlimited resume generation",
                "Unlimited resume downloads",
                "Access to all resume templates",
                "Unlimited cover letter generations",
                "Unlimited cover letter downloads",
                "ATS checker",
                "Unlimited ATS-friendly resume builder"
            ],
            cta: "ELEVATE EXPERIENCE",
            bgColor: "bg-blue-50/50",
            borderColor: "border-blue-200"
        },
        {
            name: "Pro",
            periodSuffix: isAnnual ? "Annual" : "Monthly",
            tagline: "UNLOCK FULL AI POWER & ELITE TEMPLATES",
            monthlyPrice: "249",
            annualPrice: "2988",
            effectiveMonthly: "249",
            icon: <Sparkles className="w-6 h-6 text-emerald-500" />,
            color: "emerald",
            popular: true,
            features: [
                "Unlimited resume generation",
                "Unlimited resume downloads",
                "Access to all resume templates",
                "Unlimited cover letter generations",
                "Unlimited cover letter downloads",
                "ATS checker",
                "Unlimited ATS-friendly resume builder",
                "Access to all portfolio templates",
                "Access to no-code portfolio building",
                "Portfolio live in three clicks"
            ],
            cta: "ELEVATE EXPERIENCE",
            bgColor: "bg-emerald-50/50",
            borderColor: "border-emerald-200"
        }
    ];

    return (
        <div className="bg-[#1E2532] min-h-screen pt-20 pb-32 px-4 relative font-sans">
            <div className="max-w-7xl mx-auto relative z-10">
                
                {/* Header Stats */}
                <div className="flex flex-col md:flex-row justify-between items-center mb-24 gap-12">
                    <div className="text-left">
                        <h1 className="text-4xl font-black text-white mb-1 flex items-center gap-2">
                           Subscription <span className="text-primary">Studio</span>
                        </h1>
                        <p className="text-slate-400 font-medium italic">Manage your billing, invoices, and premium access.</p>
                    </div>

                    {/* Improved Toggle Switch */}
                    <div className="flex items-center bg-white/5 p-1 rounded-full border border-white/5 shadow-sm relative w-64 h-12">
                        <button 
                            onClick={() => setIsAnnual(false)}
                            className={`relative z-10 w-1/2 h-full rounded-full text-[11px] font-black uppercase tracking-widest transition-all duration-300 ${!isAnnual ? 'text-white' : 'text-slate-500'}`}
                        >
                            Monthly
                        </button>
                        <button 
                            onClick={() => setIsAnnual(true)}
                            className={`relative z-10 w-1/2 h-full rounded-full text-[11px] font-black uppercase tracking-widest transition-all duration-300 ${isAnnual ? 'text-white' : 'text-slate-500'}`}
                        >
                            Annual
                        </button>
                        <motion.div 
                            animate={{ x: isAnnual ? '98%' : '2%' }}
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            className="absolute inset-y-1 left-0 w-[49%] bg-primary rounded-full shadow-md z-0"
                        />
                        <div className="absolute -right-14 top-1/2 -translate-y-1/2">
                            <span className="bg-emerald-500 text-white text-[8px] font-black px-2 py-0.5 rounded shadow-sm uppercase tracking-tighter">
                                Save
                            </span>
                        </div>
                    </div>

                    <div className="bg-white/5 border border-white/5 p-3 px-5 rounded-2xl flex items-center gap-4 shadow-sm">
                        <div className="text-right">
                           <p className="text-[10px] font-black text-primary uppercase tracking-widest leading-none mb-1">Active Membership</p>
                           <h4 className="text-base font-black text-white">{user?.isSubscribed ? (user?.plan || 'Pro') : 'Free Tier'}</h4>
                        </div>
                        <div className="w-10 h-10 bg-primary text-white rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
                           <Crown className="w-5 h-5" />
                        </div>
                    </div>
                </div>

                {/* Pricing Grid */}
                <div className={`grid grid-cols-1 gap-8 items-start ${isAnnual ? 'md:grid-cols-2 max-w-4xl mx-auto' : 'md:grid-cols-2 lg:grid-cols-3'}`}>
                    {tiers.filter(t => !isAnnual || t.name !== 'Free').map((tier, idx) => (
                        <motion.div
                            key={tier.name}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className={`relative rounded-[3rem] border-2 p-10 flex flex-col h-full bg-white/5 backdrop-blur-sm transition-all shadow-xl hover:bg-white/[0.07] ${
                                tier.popular ? 'border-primary shadow-primary/10' : 'border-white/5'
                            }`}
                        >
                            {tier.popular && (
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-white text-[9px] font-black px-5 py-2 rounded-xl shadow-lg uppercase tracking-[0.2em] whitespace-nowrap z-20 transition-transform group-hover:scale-105">
                                    Most Popular
                                </div>
                            )}

                            {/* Background Decorations (Self-contained overflow) */}
                            <div className="absolute inset-0 rounded-[3rem] overflow-hidden pointer-events-none">
                                <div className={`absolute -right-8 -top-8 w-32 h-32 opacity-5 rounded-full ${tier.color === 'amber' ? 'bg-amber-500' : tier.color === 'blue' ? 'bg-blue-500' : 'bg-emerald-500'}`} />
                                <div className={`absolute -right-4 top-10 w-24 h-24 opacity-5 bg-current ${tier.color === 'amber' ? 'text-amber-500' : tier.color === 'blue' ? 'text-blue-500' : 'text-emerald-500'}`}>
                                    <Crown className="w-full h-full rotate-45" />
                                </div>
                            </div>

                            <div className="mb-10 relative z-10">
                                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-8 bg-primary/10 border border-primary/20`}>
                                    {tier.icon}
                                </div>
                                <h3 className="text-2xl font-black text-white mb-2">
                                   {tier.name}{tier.periodSuffix ? ` ${tier.periodSuffix}` : ''}
                                </h3>
                                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{tier.tagline}</p>
                            </div>

                            <div className="mb-12 relative z-10">
                                <div className="flex items-baseline gap-2">
                                    <span className="text-6xl font-black text-white leading-none">
                                       ₹{isAnnual ? (tier.name === 'Free' ? '0' : tier.annualPrice) : tier.monthlyPrice}
                                    </span>
                                    <span className="text-slate-500 font-black uppercase text-[11px] tracking-widest pb-1 self-end">
                                    / {isAnnual ? 'Annual' : 'Monthly'}
                                    </span>
                                </div>
                                {isAnnual && tier.name !== 'Free' && (
                                    <div className="mt-5 inline-flex px-4 py-2 bg-primary/10 text-primary rounded-lg text-[10px] font-black uppercase tracking-widest border border-primary/20 shadow-sm">
                                       Effective ₹{tier.effectiveMonthly} / month
                                    </div>
                                )}
                            </div>

                            <ul className="space-y-4 mb-16 flex-1 relative z-10">
                                {tier.features.map((feature, fIdx) => (
                                    <li key={fIdx} className="flex items-start gap-4">
                                        <div className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center border-2 border-white/5 flex-shrink-0`}>
                                            <CheckCircle2 className={`w-3 h-3 text-primary`} strokeWidth={4} />
                                        </div>
                                        <span className="text-[13px] font-medium text-slate-400 leading-snug">
                                            {feature}
                                        </span>
                                    </li>
                                ))}
                            </ul>

                            <button
                                onClick={() => !tier.current && handleSubscribe(tier.name)}
                                disabled={tier.current}
                                className={`w-full py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 group relative overflow-hidden ${
                                    tier.current 
                                    ? 'bg-white/10 text-white cursor-default' 
                                    : 'bg-primary text-white hover:bg-primary-hover shadow-xl shadow-primary/20'
                                }`}
                            >
                                <span className="relative z-10 flex items-center gap-2">
                                    {tier.current && <CheckCircle2 className="w-5 h-5 text-glow" />}
                                    {tier.cta}
                                </span>
                                {!tier.current && (
                                    <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity" />
                                )}
                            </button>
                        </motion.div>
                    ))}
                </div>

                {/* Background Text watermark */}
                <div className="fixed bottom-0 left-0 right-0 h-40 pointer-events-none opacity-5 flex items-center justify-center">
                    <h1 className="text-[15rem] font-serif font-black select-none">STUDIO</h1>
                </div>
            </div>
        </div>
    );
};

export default Pricing;
