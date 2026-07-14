import type { ButtonHTMLAttributes } from 'react';
import { forwardRef } from 'react';
import { cn } from '../../utils/cn';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'accent' | 'outline' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
        const baseStyles = "inline-flex items-center justify-center font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98] rounded-custom";

        const variants = {
            primary: "bg-primary text-white hover:bg-primary/95 focus-visible:ring-primary shadow-premium",
            secondary: "bg-secondary text-white hover:bg-secondary/95 focus-visible:ring-secondary shadow-premium",
            accent: "bg-accent text-primary hover:bg-accent/90 focus-visible:ring-accent shadow-premium",
            outline: "border border-slate-200 bg-transparent text-custom-text hover:bg-light-section hover:text-primary",
            ghost: "bg-transparent text-custom-text hover:bg-light-section",
        };

        const sizes = {
            sm: "h-9 px-4 text-xs sm:text-sm",
            md: "h-11 px-5 text-sm sm:text-base",
            lg: "h-12 px-6 text-sm sm:text-base",
        };

        return (
            <button
                ref={ref}
                className={cn(baseStyles, variants[variant], sizes[size], className)}
                {...props}
            />
        );
    }
);

Button.displayName = "Button";
export { Button };