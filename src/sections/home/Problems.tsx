import Section from '../../components/common/Section';
import Container from '../../components/common/Container';
import {Heading} from '../../components/ui/Heading';
import { Truck, Clock, ShieldAlert } from 'lucide-react';

export default function Problems() {
    const problems = [
        {
            icon: <Clock className="w-6 h-6 text-red-500" />,
            title: "Excessive Shipping Delays",
            description: "Waiting 3-5 business days for items that are physically sitting in a retail outlet less than 3 miles from your front door."
        },
        {
            icon: <Truck className="w-6 h-6 text-red-500" />,
            title: "Extravagant Transit Fees",
            description: "Paying massive shipping margins and carrier dispatch surcharges to transport basic goods extremely short distances."
        },
        {
            icon: <ShieldAlert className="w-6 h-6 text-red-500" />,
            title: "Fragmented Local Commerce",
            description: "Sellers struggle to access neighbor demand, and local buyers remain unaware of local availability, losing money to massive digital aggregators."
        }
    ];

    return (
        <Section id="problems" background="white">
            <Container>
                <Heading
                    eyebrow="The Frustrations"
                    title="Traditional logistics are failing local trade."
                    description="Global shipping networks are excellent for imports, but they over-complicate and overcharge for local commerce."
                />

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
                    {problems.map((prob, i) => (
                        <div key={i} className="bg-light-section border border-slate-100 rounded-2xl p-8 hover:border-slate-200 transition-all duration-300 flex flex-col space-y-4">
                            <div className="p-3 bg-red-50 rounded-xl w-fit">
                                {prob.icon}
                            </div>
                            <h3 className="text-xl font-bold text-primary">{prob.title}</h3>
                            <p className="text-muted-text text-sm leading-relaxed grow">{prob.description}</p>
                        </div>
                    ))}
                </div>
            </Container>
        </Section>
    );
}