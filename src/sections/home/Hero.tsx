import Container from '../../components/common/Container';
import { Button } from '../../components/ui/Button';
import { Play, ArrowUpRight } from 'lucide-react';

export default function Hero() {
    return (
        <section id="home" className="relative min-h-[90vh] flex items-center pt-24 md:pt-32 pb-16 bg-linear-to-b from-light-section via-white to-white overflow-hidden">
            <Container className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

                {/* Left column: Text */}
                <div className="lg:col-span-7 flex flex-col space-y-6 text-center lg:text-left items-center lg:items-start">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-secondary/10 text-secondary rounded-full text-xs font-semibold tracking-wider uppercase">
                        <span>Now Live</span> <ArrowUpRight className="w-3.5 h-3.5" />
                    </div>

                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-primary leading-[1.08] tracking-tight">
                        Connecting local buyers with nearby sellers, <span className="text-secondary bg-clip-text">instantly.</span>
                    </h1>

                    <p className="text-muted-text text-base sm:text-lg md:text-xl max-w-xl leading-relaxed">
                        Eliminate traditional courier waiting periods. Trade inside your neighborhood with hyper-local listings, active routing mapping, and reliable on-demand delivery.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto pt-2">
                        <Button size="lg" variant="primary" className="w-full sm:w-auto shadow-lg shadow-primary/10">
                            Start Shopping Nearby
                        </Button>
                        <Button size="lg" variant="outline" className="w-full sm:w-auto gap-2">
                            <Play className="w-4 h-4 fill-current text-primary" /> Watch Overview
                        </Button>
                    </div>
                </div>

                {/* Right column: Graphic placeholder */}
                <div className="lg:col-span-5 w-full flex justify-center">
                    <div className="relative w-full aspect-square max-w-112.5 bg-slate-100 rounded-3xl border border-slate-200 shadow-2xl flex items-center justify-center p-8 overflow-hidden group">
                        {/* Visual design indicators representing mobile/desktop screen layouts */}
                        <div className="absolute inset-0 bg-radial from-slate-50 to-slate-100 opacity-50" />
                        <div className="z-10 text-center">
                            <div className="h-16 w-16 bg-white rounded-2xl shadow-md border border-slate-200/50 flex items-center justify-center mx-auto mb-4 text-secondary font-bold text-lg animate-bounce">
                                🚀
                            </div>
                            <p className="font-bold text-primary text-base">Hero Interactive Module</p>
                            <p className="text-xs text-muted-text mt-1">Ready for custom dashboards, maps, or interactive UI widgets</p>
                        </div>
                        <div className="absolute bottom-4 left-4 right-4 h-2 bg-slate-200 rounded-full overflow-hidden">
                            <div className="h-full w-2/3 bg-secondary rounded-full" />
                        </div>
                    </div>
                </div>

            </Container>
        </section>
    );
}