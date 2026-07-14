import type { ReactNode } from 'react';
import { cn } from '../../utils/cn';

interface SectionProps {
    children: ReactNode;
    id?: string;
    className?: string;
    background?: 'white' | 'light' | 'dark';
}

export default function Section({ children, id, className, background = 'white' }: SectionProps) {
    const bgClasses = {
        white: 'bg-white text-custom-text',
        light: 'bg-light-section text-custom-text',
        dark: 'bg-primary text-white',
    };

    return (
        <section
            id={id}
            className={cn(
                "py-16 md:py-24 lg:py-32 transition-colors duration-200 overflow-hidden",
                bgClasses[background],
                className
            )}
        >
            {children}
        </section>
    );
}