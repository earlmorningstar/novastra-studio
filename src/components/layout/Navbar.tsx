import { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import Container from '../common/Container';
import { Button } from '../ui/Button';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    // Monitor scroll height to toggle navbar style
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { label: 'Home', href: '#home' },
        { label: 'Services', href: '#services' },
        { label: 'Portfolio', href: '#portfolio' },
        { label: 'About', href: '#about' },
        { label: 'Contact', href: '#contact' },
    ];

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-premium py-3'
            : 'bg-transparent py-5'
            }`}>
            <Container className="flex items-center justify-between">
                {/* Brand Logo & Image Fallback Block */}
                <a href="#home" className="flex items-center gap-2.5 group">
                    <div className="h-9 w-9 bg-primary text-white font-black text-base flex items-center justify-center rounded-custom transition-transform duration-300 group-hover:scale-105 shadow-premium">
                        {/* Try to load logo image, fall back to stylised 'N' */}
                        <img
                            src="/src/assets/logos/novastra_s_logo.png"
                            alt="Novastra Studio"
                            className="h-full w-full object-contain rounded-custom hidden"
                            onError={(e) => { e.currentTarget.style.display = 'none'; }}
                        />
                        <span className="block font-sans">N</span>
                    </div>
                    <span className="text-lg font-bold text-primary tracking-tight">Novastra</span>
                </a>

                {/* Navigation Middle Links */}
                <div className="hidden lg:flex items-center gap-7">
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

                {/* CTA Actions (Desktop) */}
                <div className="hidden md:flex items-center gap-3">
                    <Button variant="primary" size="sm" className="gap-2">
                        Book Growth Audit <ArrowRight className="w-4 h-4" />
                    </Button>
                </div>

                {/* Toggle (Mobile Menu) */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="p-2 text-primary lg:hidden focus:outline-none"
                    aria-label="Toggle Menu"
                >
                    {isOpen ? <X className="w-5.5 h-5.5" /> : <Menu className="w-5.5 h-5.5" />}
                </button>
            </Container>

            {/* Mobile Menu Overlay */}
            {isOpen && (
                <div className="lg:hidden absolute top-full left-0 right-0 border-b border-slate-100 bg-white px-6 py-6 space-y-5 shadow-premium-lg animate-in fade-in slide-in-from-top-4 duration-200">
                    <div className="flex flex-col gap-4">
                        {navLinks.map((link) => (
                            <a
                                key={link.label}
                                href={link.href}
                                onClick={() => setIsOpen(false)}
                                className="text-base font-semibold text-custom-text hover:text-secondary transition-colors"
                            >
                                {link.label}
                            </a>
                        ))}
                    </div>
                    <hr className="border-slate-100" />
                    <Button variant="primary" className="w-full gap-2">
                        Book Growth Audit <ArrowRight className="w-4 h-4" />
                    </Button>
                </div>
            )}
        </nav>
    );
}