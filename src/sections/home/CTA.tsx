import Section from '../../components/common/Section';
import Container from '../../components/common/Container';
import { Button } from '../../components/ui/Button';

export default function CTA() {
    return (
        <Section id="cta" background="dark">
            <Container className="text-center max-w-4xl flex flex-col items-center space-y-8">
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-tight">
                    Ready to supercharge your neighborhood's commerce engine?
                </h2>
                <p className="text-slate-300 text-base sm:text-lg md:text-xl max-w-2xl leading-relaxed">
                    Unlock modern localized delivery options. Sync catalogs, set up local pickup routes, and connect with customers right in your neighborhood.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto pt-2">
                    <Button size="lg" variant="accent" className="w-full sm:w-auto font-extrabold text-primary">
                        Register Your Storefront
                    </Button>
                    <Button size="lg" variant="outline" className="w-full sm:w-auto border-white text-white hover:bg-white/10">
                        Speak to Sales
                    </Button>
                </div>
            </Container>
        </Section>
    );
}