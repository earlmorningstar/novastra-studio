import type { HTMLAttributes } from 'react';
import { forwardRef } from 'react';
import { cn } from '../../utils/cn';

interface HeadingProps extends HTMLAttributes<HTMLDivElement> {
    eyebrow?: string;
    title: string;
    description?: string;
    align?: 'left' | 'center' | 'right';
    lightTheme?: boolean;
}

const Heading = forwardRef<HTMLDivElement, HeadingProps>(
    ({ className, eyebrow, title, description, align = 'center', lightTheme = true, ...props }, ref) => {
        const alignment = {
            left: "text-left items-start",
            center: "text-center items-center mx-auto",
            right: "text-right items-end",
        };

        return (
            <div
                ref={ref}
                className={cn("flex flex-col max-w-3xl mb-12 md:mb-16 w-full", alignment[align], className)}
                {...props}
            >
                {eyebrow && (
                    <span className="text-xs md:text-sm font-semibold tracking-wider uppercase text-secondary mb-3">
                        {eyebrow}
                    </span>
                )}
                <h2 className={cn(
                    "text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.15]",
                    lightTheme ? "text-primary" : "text-white"
                )}>
                    {title}
                </h2>
                {description && (
                    <p className={cn(
                        "mt-4 text-base md:text-lg leading-relaxed",
                        lightTheme ? "text-muted-text" : "text-slate-300"
                    )}>
                        {description}
                    </p>
                )}
            </div>
        );
    }
);

Heading.displayName = "Heading";
export { Heading };