import Section from '../../components/common/Section';
import Container from '../../components/common/Container';
import {Heading} from '../../components/ui/Heading';

export default function WhyChooseUs() {
    const stats = [
        { value: "14m", label: "Average Delivery Time" },
        { value: "99.8%", label: "Transaction Escrow Success" },
        { value: "$4.20", label: "Average Savings Per Cargo Run" },
        { value: "12,000+", label: "Verified Merchants Active" }
    ];

    return (
        <Section id="why-choose-us" background="white">
            <Container className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

                {/* Left Column: Text heading */}
                <div className="lg:col-span-6 flex flex-col space-y-6">
                    <Heading
                        eyebrow="Market Edge"
                        title="Why local logistics rely on KlozeBuy."
                        description="We bypassed centralized container yards and long-haul shipping routes. By shifting focus back to local inventory, we created a faster, more cost-effective way to trade."
                        align="left"
                        className="mb-0 md:mb-0 max-w-none"
                    />
                </div>

                {/* Right Column: Statistics Grid */}
                <div className="lg:col-span-6 grid grid-cols-2 gap-4 sm:gap-6">
                    {stats.map((stat, i) => (
                        <div key={i} className="bg-light-section border border-slate-100 rounded-2xl p-6 text-center hover:border-slate-200 transition-colors">
                            <p className="text-3xl sm:text-4xl font-extrabold text-secondary tracking-tight mb-2">{stat.value}</p>
                            <p className="text-xs sm:text-sm text-muted-text font-semibold uppercase tracking-wider leading-relaxed">{stat.label}</p>
                        </div>
                    ))}
                </div>

            </Container>
        </Section>
    );
}