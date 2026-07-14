import Section from '../../components/common/Section';
import Container from '../../components/common/Container';
import {Heading} from '../../components/ui/Heading';

export default function Process() {
    const steps = [
        {
            number: "01",
            title: "Store Onboarding",
            description: "Merchants upload catalogs to our secure mapping engine using simple bulk API files."
        },
        {
            number: "02",
            title: "Buyer Checkout",
            description: "Local shoppers order items using the secure, decentralized credit hold system."
        },
        {
            number: "03",
            title: "Optimized Hand-off",
            description: "Nearby runners accept dispatch notifications via SMS or app alerts, grabbing goods in minutes."
        },
        {
            number: "04",
            title: "Instant Release",
            description: "GPS handshakes verify when physical items match locations, clearing merchant payouts instantly."
        }
    ];

    return (
        <Section id="process" background="light">
            <Container>
                <Heading
                    eyebrow="The Workflow"
                    title="Four simple steps to absolute velocity."
                    description="We make micro-logistics simple. Here's exactly how we manage routing behind the scenes."
                />

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
                    {steps.map((step, i) => (
                        <div key={i} className="relative flex flex-col space-y-4 group">
                            {/* Vertical connector line on mobile, horizontal on desktop */}
                            {i < steps.length - 1 && (
                                <div className="hidden lg:block absolute top-7 left-14 right-0 h-0.5 bg-slate-200" />
                            )}

                            <div className="h-14 w-14 rounded-2xl bg-secondary text-white font-extrabold text-lg flex items-center justify-center shadow-lg shadow-secondary/20 z-10 transition-transform duration-300 group-hover:scale-110">
                                {step.number}
                            </div>

                            <h3 className="text-lg font-bold text-primary">{step.title}</h3>
                            <p className="text-muted-text text-sm leading-relaxed">{step.description}</p>
                        </div>
                    ))}
                </div>
            </Container>
        </Section>
    );
}