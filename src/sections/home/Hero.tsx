import Container from '../../components/common/Container';
import { Button } from '../../components/ui/Button';
import { ArrowRight, Star, ArrowUpRight, TrendingUp, CheckCircle, BrainCircuit } from 'lucide-react';

export default function Hero() {
    return (
        <section id="home" className="relative min-h-screen flex items-center pt-28 md:pt-36 pb-16 bg-linear-to-b from-light-section via-white to-white overflow-hidden">

            {/* Decorative Radial Background (Pure CSS Glow) */}
            <div className="absolute top-0 right-0 -translate-y-12 translate-x-12 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 -translate-x-12 translate-y-12 w-96 h-96 bg-secondary/5 rounded-full blur-3xl pointer-events-none" />

            <Container className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center z-10">

                {/* Left Side Column */}
                <div className="lg:col-span-7 flex flex-col space-y-6 md:space-y-8 text-center lg:text-left items-center lg:items-start">

                    {/* Tagline Indicator */}
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-secondary/5 border border-secondary/10 text-secondary rounded-full text-xs font-semibold tracking-wider uppercase">
                        <span className="flex h-2 w-2 rounded-full bg-secondary animate-pulse" />
                        <span>Premium Web Architecture & AI Systems</span>
                    </div>

                    {/* Headline */}
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-primary leading-[1.12] tracking-tight max-w-2xl">
                        Turn Your Website Into Your <span className="text-secondary">Best Salesperson.</span>
                    </h1>

                    {/* Subheadline */}
                    <p className="text-muted-text text-base sm:text-lg md:text-xl max-w-xl leading-relaxed">
                        We design high-converting websites and AI-powered digital systems that help law firms, medical clinics, and real estate agencies attract, convert, and retain more customers.
                    </p>

                    {/* CTA Group */}
                    <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                        <Button size="lg" variant="primary" className="w-full sm:w-auto shadow-premium group">
                            Book a Free Growth Audit
                            <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </Button>
                        <Button size="lg" variant="outline" className="w-full sm:w-auto">
                            View Our Work
                        </Button>
                    </div>

                    {/* Social Proof Trust Indicators */}
                    <div className="flex flex-col sm:flex-row items-center gap-3 pt-2 text-center sm:text-left">
                        {/* Avatar Stack Placeholder */}
                        <div className="flex -space-x-2">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="h-8 w-8 rounded-full bg-slate-200 border-2 border-white flex items-center justify-center text-[10px] font-bold text-primary">
                                    {`U${i}`}
                                </div>
                            ))}
                        </div>
                        <div className="flex flex-col">
                            <div className="flex items-center justify-center sm:justify-start gap-1">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                                ))}
                                <span className="text-xs font-bold text-primary ml-1">5.0 Rating</span>
                            </div>
                            <p className="text-xs text-muted-text">Trusted by 50+ clinics, law firms, & agencies.</p>
                        </div>
                    </div>

                </div>

                {/* Right Side Column (Live Premium Mockup Interface) */}
                <div className="lg:col-span-5 w-full flex justify-center">
                    <div className="relative w-full aspect-4/5 max-w-110 sm:max-w-115 bg-slate-900 rounded-custom p-6 shadow-premium-lg border border-slate-800 overflow-hidden text-slate-100 flex flex-col justify-between">

                        {/* Decorative Grid Lines */}
                        <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] bg-size-[16px_16px] opacity-30 pointer-events-none" />

                        {/* Header / Mock Browser Header */}
                        <div className="flex items-center justify-between border-b border-slate-800 pb-4 z-10">
                            <div className="flex items-center gap-1.5">
                                <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                                <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                            </div>
                            <div className="px-3 py-1 bg-slate-800/60 rounded-md text-[10px] text-slate-400 border border-slate-700/50">
                                dashboard.novastra.studio
                            </div>
                            <BrainCircuit className="w-4 h-4 text-accent" />
                        </div>

                        {/* Live Stats UI */}
                        <div className="space-y-5 py-6 z-10 grow flex flex-col justify-center">

                            {/* Box 1: Sales Conversion Speed */}
                            <div className="p-4 bg-slate-800/40 border border-slate-800 rounded-custom shadow-premium flex items-center justify-between transition-transform duration-300 hover:scale-[1.02]">
                                <div className="space-y-1">
                                    <p className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Total Leads Acquired</p>
                                    <p className="text-2xl font-black text-white">412 Leads</p>
                                </div>
                                <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-lg">
                                    <TrendingUp className="w-5 h-5" />
                                </div>
                            </div>

                            {/* Box 2: Lead Funnel with Conversion Status */}
                            <div className="p-4 bg-slate-800/40 border border-slate-800 rounded-custom shadow-premium space-y-3">
                                <p className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Website Sales Engine</p>
                                <div className="space-y-2 text-xs">
                                    <div className="flex items-center justify-between">
                                        <span className="flex items-center gap-2 text-slate-300">
                                            <CheckCircle className="w-3.5 h-3.5 text-accent" /> Custom Booking Module
                                        </span>
                                        <span className="text-emerald-400 font-bold">+28% Bookings</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="flex items-center gap-2 text-slate-300">
                                            <CheckCircle className="w-3.5 h-3.5 text-accent" /> AI Pre-qualification Agent
                                        </span>
                                        <span className="text-emerald-400 font-bold">Active 24/7</span>
                                    </div>
                                </div>
                            </div>

                        </div>

                        {/* Simulated Live Action Status */}
                        <div className="bg-primary/80 border border-slate-800 rounded-custom p-3.5 flex items-center justify-between text-xs z-10">
                            <div className="flex items-center gap-2">
                                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
                                <span className="text-slate-300">AI Agent just pre-qualified 1 lead</span>
                            </div>
                            <ArrowUpRight className="w-4 h-4 text-slate-400" />
                        </div>

                    </div>
                </div>

            </Container>
        </section>
    );
}