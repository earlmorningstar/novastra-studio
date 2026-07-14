import type { ReactNode } from 'react';
import { cn } from '../../utils/cn';

interface FeatureCardProps {
    icon: ReactNode;
    title: string;
    description: string;
    className?: string;
}

export default function FeatureCard({
    icon,
    title,
    description,
    className
}: FeatureCardProps) {
    return (
        <div
            className={cn(
                "group p-6 sm:p-8 bg-white border border-slate-100 rounded-custom shadow-premium hover:shadow-premium-lg transition-all duration-300 hover:-translate-y-1 flex flex-col items-start text-left focus-within:ring-2 focus-within:ring-secondary focus-within:ring-offset-2",
                className
            )}
        >
            {/* Icon frame swaps dynamically on hover state */}
            <div className="p-3 bg-secondary/5 text-secondary rounded-custom mb-5 transition-colors duration-300 group-hover:bg-secondary group-hover:text-white">
                {icon}
            </div>
            {/* Structural Accessibility: Internal Card items are standard H3 elements */}
            <h3 className="text-lg font-bold text-primary mb-2 tracking-tight">
                {title}
            </h3>
            <p className="text-muted-text text-sm sm:text-base leading-relaxed">
                {description}
            </p>
        </div>
    );
}