import Section from '../../components/common/Section';
import Container from '../../components/common/Container';
import {Heading} from '../../components/ui/Heading';
import { Button } from '../../components/ui/Button';
import { CheckCircle2 } from 'lucide-react';

export default function Solutions() {
    const features = [
        "Hyper-local store discoverability engine",
        "On-demand dispatch integration matching nearby buyers",
        "Transparent pricing model with negligible baseline transaction overheads",
        "Verified instant escrow protection for both buyer and seller security"
    ];

    return (
        <Section id="solutions" background="light">
            <Container className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

                {/* Visual Column */}
                <div className="lg:col-span-5 order-last lg:order-first">
                    <div className="bg-white rounded-3xl p-8 border border-slate-200/60 shadow-xl space-y-6">
                        <h4 className="font-bold text-primary text-lg border-b border-slate-100 pb-3 flex justify-between items-center">
                            <span>Transaction Engine</span>
                            <span className="text-xs bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full font-bold">Secure</span>
                        </h4>
                        <div className="space-y-3">
                            <div className="h-10 bg-slate-50 border border-slate-100 rounded-lg flex items-center justify-between px-3 text-xs text-muted-text">
                                <span>Routing to buyer address</span>
                                <span className="font-bold text-primary">0.8 Miles</span>
                            </div>
                            <div className="h-10 bg-slate-50 border border-slate-100 rounded-lg flex items-center justify-between px-3 text-xs text-muted-text">
                                <span>Escrow Hold Activated</span>
                                <span className="font-bold text-emerald-600">Pending Receipt</span>
                            </div>
                        </div>
                        <div className="bg-primary text-white p-4 rounded-xl flex items-center justify-between text-sm font-semibold">
                            <span>Settlement Duration</span>
                            <span className="text-accent font-bold">&lt; 15 Mins</span>
                        </div>
                    </div>
                </div>

                {/* Copy Column */}
                <div className="lg:col-span-7 flex flex-col space-y-6">
                    <Heading
                        eyebrow="The Breakthrough"
                        title="Smarter, faster, neighbor-centric mechanics"
                        description="Our system establishes a virtual bridge directly between physical inventory on local shelves and close-by digital carts."
                        align="left"
                        className="mb-0 md:mb-0 max-w-none"
                    />

                    <ul className="space-y-4">
                        {features.map((feat, i) => (
                            <li key={i} className="flex items-start gap-3">
                                <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                                <span className="text-custom-text text-sm sm:text-base font-medium">{feat}</span>
                            </li>
                        ))}
                    </ul>

                    <div className="pt-2">
                        <Button variant="primary">How It Works</Button>
                    </div>
                </div>

            </Container>
        </Section>
    );
}