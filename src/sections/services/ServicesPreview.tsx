import SectionContainer from '../../components/common/SectionContainer';
import SectionHeading from '../../components/ui/SectionHeading';
import FeatureCard from '../../components/ui/FeatureCard';
import { Layout, RefreshCw, Bot, BarChart3, FileText, Settings } from 'lucide-react';

export default function ServicesPreview() {
    const services = [
        {
            icon: <Layout className="w-5 h-5" aria-hidden="true" />,
            title: "Website Design",
            description: "Bespoke digital experiences built for clean readability and high-end brand positioning."
        },
        {
            icon: <RefreshCw className="w-5 h-5" aria-hidden="true" />,
            title: "Website Redesign",
            description: "Transform your legacy system into a sleek, fast, and secure client acquisition asset."
        },
        {
            icon: <Bot className="w-5 h-5" aria-hidden="true" />,
            title: "AI Automation",
            description: "Integrate autonomous agents to pre-qualify inbound client enquiries instantly 24/7."
        },
        {
            icon: <BarChart3 className="w-5 h-5" aria-hidden="true" />,
            title: "Business Web Applications",
            description: "Engineered platforms built specifically to run internal tools, portals, and service layers."
        },
        {
            icon: <FileText className="w-5 h-5" aria-hidden="true" />,
            title: "Landing Pages",
            description: "Highly focused, performance-tuned single pages built for explicit digital conversion campaigns."
        },
        {
            icon: <Settings className="w-5 h-5" aria-hidden="true" />,
            title: "Website Maintenance",
            description: "Continuous server monitoring, weekly security patching, and structural performance maintenance."
        }
    ];

    return (
        <SectionContainer id="services" background="white">
            <SectionHeading
                badge="Core Expertise"
                title="Tailored Solutions for Specialized Verticals"
                description="Explore our functional engineering services designed to turn attention into consistent revenue pipelines."
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {services.map((service, i) => (
                    <FeatureCard
                        key={i}
                        icon={service.icon}
                        title={service.title}
                        description={service.description}
                    />
                ))}
            </div>
        </SectionContainer>
    );
}