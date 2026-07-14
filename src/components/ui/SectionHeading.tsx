import { cn } from '../../utils/cn';

interface SectionHeadingProps {
    badge?: string;
    title: string;
    description?: string;
    align?: 'center' | 'left';
    className?: string;
}

export default function SectionHeading({
    badge,
    title,
    description,
    align = 'center',
    className
}: SectionHeadingProps) {
    return (
        <div
            className={cn(
                "flex flex-col space-y-4 max-w-3xl mb-12 md:mb-16",
                align === 'center' ? "text-center mx-auto" : "text-left",
                className
            )}
        >
            {badge && (
                <span className="inline-flex items-center self-center px-3 py-1 bg-secondary/5 border border-secondary/10 text-secondary rounded-full text-xs font-semibold tracking-wider uppercase w-fit">
                    {badge}
                </span>
            )}
            {/* Structural Accessibility: Standardized H2 for Page Sections */}
            <h2 className="text-3xl sm:text-4xl font-extrabold text-primary tracking-tight leading-[1.15]">
                {title}
            </h2>
            {description && (
                <p className="text-muted-text text-base sm:text-lg leading-relaxed">
                    {description}
                </p>
            )}
        </div>
    );
}