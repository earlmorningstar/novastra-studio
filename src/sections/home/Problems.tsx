import SectionContainer from '../../components/common/SectionContainer';
import SectionHeading from '../../components/ui/SectionHeading';
import FeatureCard from '../../components/ui/FeatureCard';
import { AlertCircle, ShieldAlert, Smartphone, HelpCircle, Hourglass, ZapOff } from 'lucide-react';

export default function Problems() {
    const problems = [
        {
            icon: <ShieldAlert className="w-5 h-5" aria-hidden="true" />,
            title: "Outdated First Impressions",
            description: "An old website can reduce trust before a prospect even contacts you."
        },
        {
            icon: <ZapOff className="w-5 h-5" aria-hidden="true" />,
            title: "Slow Performance",
            description: "Visitors leave quickly when pages take too long to load."
        },
        {
            icon: <Smartphone className="w-5 h-5" aria-hidden="true" />,
            title: "Poor Mobile Experience",
            description: "Most visitors browse on their phones. Your website should work flawlessly everywhere."
        },
        {
            icon: <AlertCircle className="w-5 h-5" aria-hidden="true" />,
            title: "Low Conversion Rates",
            description: "Traffic means little if visitors aren’t taking action."
        },
        {
            icon: <HelpCircle className="w-5 h-5" aria-hidden="true" />,
            title: "No Clear Call-to-Action",
            description: "Visitors shouldn’t have to guess what to do next."
        },
        {
            icon: <Hourglass className="w-5 h-5" aria-hidden="true" />,
            title: "Manual Processes",
            description: "Booking appointments and handling enquiries manually wastes valuable time."
        }
    ];

    return (
        <SectionContainer id="problems" background="white">
            <SectionHeading
                badge="The Cost of Friction"
                title="Your Website Should Bring You Business—Not Hold You Back."
                description="A modern website should help your business earn trust, generate enquiries, and convert visitors into customers. If it isn’t doing that, it’s time for something better."
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {problems.map((prob, i) => (
                    <FeatureCard
                        key={i}
                        icon={prob.icon}
                        title={prob.title}
                        description={prob.description}
                    />
                ))}
            </div>
        </SectionContainer>
    );
}