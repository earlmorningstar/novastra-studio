import { useState } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import Container from '../common/Container';
import { Button } from '../ui/Button';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const navLinks = [
        { label: 'Problems', href: '#problems' },
        { label: 'Solutions', href: '#solutions' },
        { label: 'Services', href: '#services' },
        { label: 'Portfolio', href: '#portfolio' },
        { label: 'Process', href: '#process' },
        { label: 'FAQ', href: '#faq' },
    ];

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
            <Container className="flex items-center justify-between h-16 md:h-20">
                {/* Logo */}
                <a href="#home" className="text-xl font-extrabold text-primary flex items-center gap-2">
                    <span className="h-8 w-8 bg-secondary rounded-lg flex items-center justify-center text-white font-black text-sm">K</span>
                    <span>KlozeBuy</span>
                </a>

                {/* Desktop Links */}
                <div className="hidden lg:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            className="text-sm font-medium text-muted-text hover:text-primary transition-colors duration-200"
                        >
                            {link.label}
                        </a>
                    ))}
                </div>

                {/* Desktop CTA */}
                <div className="hidden md:flex items-center gap-4">
                    <Button variant="ghost" size="sm">Sign In</Button>
                    <Button variant="primary" size="sm" className="gap-2">
                        Get Started <ArrowRight className="w-4 h-4" />
                    </Button>
                </div>

                {/* Mobile Hamburger Toggle */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="p-2 -mr-2 text-primary lg:hidden focus:outline-none"
                    aria-label="Toggle Navigation Menu"
                >
                    {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </Container>

            {/* Mobile Drawer Overlay */}
            {isOpen && (
                <div className="lg:hidden absolute top-16 left-0 right-0 border-b border-slate-100 bg-white px-6 py-8 space-y-6 shadow-xl animate-in fade-in slide-in-from-top duration-200">
                    <div className="flex flex-col gap-5">
                        {navLinks.map((link) => (
                            <a
                                key={link.label}
                                href={link.href}
                                onClick={() => setIsOpen(false)}
                                className="text-lg font-semibold text-custom-text hover:text-secondary transition-colors"
                            >
                                {link.label}
                            </a>
                        ))}
                    </div>
                    <hr className="border-slate-100" />
                    <div className="flex flex-col gap-3">
                        <Button variant="outline" className="w-full">Sign In</Button>
                        <Button variant="primary" className="w-full">Get Started</Button>
                    </div>
                </div>
            )}
        </nav>
    );
}