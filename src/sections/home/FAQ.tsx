import { useState } from 'react';
import Section from '../../components/common/Section';
import Container from '../../components/common/Container';
import { Heading } from '../../components/ui/Heading';
import { ChevronDown } from 'lucide-react';

export default function FAQ() {
    const faqs = [
        {
            question: "Are there onboarding setup costs for neighborhood storefronts?",
            answer: "No, baseline catalog configuration, store setup, and micro-target integration features are free. We keep our fees aligned with your success by taking a small, transparent margin on cleared transactions."
        },
        {
            question: "How do you guarantee transaction safety during the courier exchange?",
            answer: "We hold funds securely in escrow. Funds are only released to the seller once the buyer's phone and the courier's phone establish a secure GPS handshake within proximity of the delivery coordinates."
        },
        {
            question: "What is the geographic radius threshold for localized orders?",
            answer: "To ensure deliveries remain fast and efficient, our systems default search results and merchant matching to a tight 3.5-mile radius around the customer's coordinate point."
        }
    ];

    // Keep track of which accordion panels are expanded
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <Section id="faq" background="white">
            <Container>
                <Heading
                    eyebrow="Help Desk"
                    title="Frequently Asked Questions"
                    description="Everything you need to know about setting up storefront profiles, payouts, and delivery networks."
                />

                <div className="max-w-3xl mx-auto space-y-4">
                    {faqs.map((faq, i) => {
                        const isOpen = openIndex === i;
                        return (
                            <div
                                key={i}
                                className="border border-slate-100 bg-light-section rounded-xl overflow-hidden transition-all duration-300 hover:border-slate-200"
                            >
                                <button
                                    onClick={() => setOpenIndex(isOpen ? null : i)}
                                    className="w-full flex items-center justify-between p-5 text-left font-bold text-primary text-sm sm:text-base hover:text-secondary focus:outline-none"
                                >
                                    <span>{faq.question}</span>
                                    <ChevronDown className={`w-5 h-5 text-muted-text transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                                </button>

                                {isOpen && (
                                    <div className="px-5 pb-5 pt-1 text-muted-text text-sm sm:text-base leading-relaxed border-t border-slate-100 bg-white">
                                        {faq.answer}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </Container>
        </Section>
    );
}