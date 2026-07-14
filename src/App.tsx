import Navbar from './components/layout/Navbar';
import Hero from './sections/home/Hero';
import TrustBar from './sections/home/TrustBar';
import Problems from './sections/home/Problems';
import HowWeHelp from './sections/home/HowWeHelp';
import ServicesPreview from './sections/services/ServicesPreview';
import Solutions from './sections/home/Solutions';
import ServicesSection from './sections/services/ServicesSection';
import PortfolioSection from './sections/portfolio/PortfolioSection';
import WhyChooseUs from './sections/home/WhyChooseUs';
import Process from './sections/home/Process';
import FAQ from './sections/home/FAQ';
import CTA from './sections/home/CTA';
import Footer from './components/layout/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Sticky Top Header Shell */}
      <Navbar />

      {/* Main Container Assembly with Navbar Offset */}
      <main className="grow pt-16 lg:pt-20">
        <Hero />
        <TrustBar />
        <Problems />
        <HowWeHelp />
        <ServicesPreview />
        <Solutions />
        <ServicesSection />
        <PortfolioSection />
        <WhyChooseUs />
        <Process />
        <FAQ />
        <CTA />
      </main>

      {/* Footer Shell */}
      <Footer />
    </div>
  );
}