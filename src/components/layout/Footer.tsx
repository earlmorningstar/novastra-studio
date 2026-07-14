import Container from '../common/Container';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-primary text-slate-300 py-16 border-t border-slate-800">
            <Container>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-12">

                    {/* Brand block */}
                    <div className="space-y-4">
                        <div className="text-white text-xl font-bold flex items-center gap-2">
                            <span className="h-8 w-8 bg-secondary rounded-lg flex items-center justify-center text-white font-extrabold text-sm">K</span>
                            <span>KlozeBuy</span>
                        </div>
                        <p className="text-sm text-slate-400 leading-relaxed">
                            Seamlessly connecting neighborhood businesses with nearby buyers to orchestrate fast, localized delivery.
                        </p>
                        <div className="flex items-center gap-3 pt-2">
                            {/* Custom SVG: X (formerly Twitter) */}
                            <a href="#" className="p-2.5 bg-slate-800 hover:bg-secondary rounded-lg transition-all text-white hover:-translate-y-0.5 inline-flex items-center justify-center" aria-label="X (Twitter)">
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                                </svg>
                            </a>
                            {/* Custom SVG: GitHub */}
                            <a href="#" className="p-2.5 bg-slate-800 hover:bg-secondary rounded-lg transition-all text-white hover:-translate-y-0.5 inline-flex items-center justify-center" aria-label="GitHub">
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                                </svg>
                            </a>
                            {/* Custom SVG: LinkedIn */}
                            <a href="#" className="p-2.5 bg-slate-800 hover:bg-secondary rounded-lg transition-all text-white hover:-translate-y-0.5 inline-flex items-center justify-center" aria-label="LinkedIn">
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    {/* Nav column */}
                    <div>
                        <h4 className="text-white font-bold text-base mb-4">Company</h4>
                        <ul className="space-y-3 text-sm">
                            <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
                            <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
                            <li><a href="#portfolio" className="hover:text-white transition-colors">Portfolio</a></li>
                            <li><a href="#process" className="hover:text-white transition-colors">Our Process</a></li>
                        </ul>
                    </div>

                    {/* Legal column */}
                    <div>
                        <h4 className="text-white font-bold text-base mb-4">Legal</h4>
                        <ul className="space-y-3 text-sm">
                            <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Cookie Policy</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Local Rules</a></li>
                        </ul>
                    </div>

                    {/* Contact column */}
                    <div className="space-y-4 text-sm">
                        <h4 className="text-white font-bold text-base mb-4">Contact</h4>
                        <div className="flex items-start gap-3">
                            <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                            <span className="text-slate-400">742 Evergreen Terrace, Springfield</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <Phone className="w-5 h-5 text-accent shrink-0" />
                            <span className="text-slate-400">+1 (555) 019-2831</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <Mail className="w-5 h-5 text-accent shrink-0" />
                            <span className="text-slate-400">hello@klozebuy.com</span>
                        </div>
                    </div>

                </div>

                <hr className="border-slate-800 my-8" />

                {/* Legal & Copy bottom bar */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
                    <p>&copy; {currentYear} KlozeBuy. All rights reserved.</p>
                    <div className="flex items-center gap-6">
                        <a href="#" className="hover:text-white transition-colors">Privacy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms</a>
                        <a href="#" className="hover:text-white transition-colors">System Status</a>
                    </div>
                </div>
            </Container>
        </footer>
    );
}