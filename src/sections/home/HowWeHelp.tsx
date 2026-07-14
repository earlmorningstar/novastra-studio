import SectionContainer from '../../components/common/SectionContainer';
import SectionHeading from '../../components/ui/SectionHeading';
import FeatureCard from '../../components/ui/FeatureCard';
import { Target, Cpu, TrendingUp } from 'lucide-react';

export default function HowWeHelp() {
    const steps = [
        {
            icon: <Target className="w-6 h-6" aria-hidden="true" />,
            title: "1. Strategy",
            description: "We understand your business, your audience, and your goals before we design anything."
        },
        {
            icon: <Cpu className="w-6 h-6" aria-hidden="true" />,
            title: "2. Build",
            description: "Fast, responsive websites powered by modern technologies."
        },
        {
            icon: <TrendingUp className="w-6 h-6" aria-hidden="true" />,
            title: "3. Grow",
            description: "Continuous improvements, AI automation, and digital systems that help your business scale."
        }
    ];

    return (
        <SectionContainer id="how-we-help" background="gray">
            <SectionHeading
                badge="Our Framework"
                title="Built for Growth, Not Just Good Looks"
                description="We layer structural engineering over aesthetic composition to achieve real business outcomes."
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                {steps.map((step, i) => (
                    <FeatureCard
                        key={i}
                        icon={step.icon}
                        title={step.title}
                        description={step.description}
                        className="border-slate-200/50 bg-white shadow-sm"
                    />
                ))}
            </div>
        </SectionContainer>
    );
}