import Section from '../../components/common/Section';
import Container from '../../components/common/Container';
import {Heading} from '../../components/ui/Heading';
import { ShoppingBag, Landmark, Navigation2, Zap } from 'lucide-react';

export default function ServicesSection() {
    const services = [
        {
            icon: <ShoppingBag className="w-6 h-6 text-white" />,
            title: "Store Catalog Syncing",
            description: "Convert your local shelves into searchable listings seamlessly. Works directly with barcode exports."
        },
        {
            icon: <Navigation2 className="w-6 h-6 text-white" />,
            title: "On-Demand Dispatching",
            description: "Connect automatically with local gig drivers or courier nodes to facilitate near-instant physical handoffs."
        },
        {
            icon: <Landmark className="w-6 h-6 text-white" />,
            title: "Localized Escrow Payments",
            description: "Funds clear instantly when both buyer and runner verify coordinates at point of delivery."
        },
        {
            icon: <Zap className="w-6 h-6 text-white" />,
            title: "Micro-Ad Targeting",
            description: "Announce hyper-local deals instantly to customers inside a customized geographic radius."
        }
    ];

    return (
        <Section id="services" background="white">
            <Container>
                <Heading
                    eyebrow="Our Services"
                    title="Tailored modules for local supply chains."
                    description="Everything your business needs to deploy localized, safe, and lightning-fast logistics."
                />

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {services.map((service, i) => (
                        <div key={i} className="bg-light-section border border-slate-100 rounded-2xl p-6 hover:-translate-y-1 transition-all duration-300">
                            <div className="h-12 w-12 bg-secondary rounded-xl flex items-center justify-center mb-5 shadow-lg shadow-secondary/20">
                                {service.icon}
                            </div>
                            <h3 className="text-lg font-bold text-primary mb-2">{service.title}</h3>
                            <p className="text-muted-text text-sm leading-relaxed">{service.description}</p>
                        </div>
                    ))}
                </div>
            </Container>
        </Section>
    );
}