import type { ReactNode } from 'react';
import { cn } from '../../utils/cn';
import Container from './Container';

interface SectionContainerProps {
    id: string;
    background?: 'white' | 'gray';
    className?: string;
    children: ReactNode;
}

export default function SectionContainer({
    id,
    background = 'white',
    className,
    children
}: SectionContainerProps) {
    return (
        <section
            id={id}
            className={cn(
                "py-20 md:py-28 transition-colors duration-200 focus:outline-none",
                background === 'gray' ? "bg-light-section" : "bg-white",
                className
            )}
        >
            <Container>{children}</Container>
        </section>
    );
}