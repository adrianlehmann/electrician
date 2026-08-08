import { Navbar } from '@/components/sections/Navbar';
import { Hero } from '@/components/sections/Hero';
import { EmergencyBanner } from '@/components/sections/EmergencyBanner';
import { Services } from '@/components/sections/Services';
import { EVSection } from '@/components/sections/EVSection';
import { PanelSection } from '@/components/sections/PanelSection';
import { WhyUs } from '@/components/sections/WhyUs';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { Reviews } from '@/components/sections/Reviews';
import { ReviewHighlight } from '@/components/sections/ReviewHighlight';
import { About } from '@/components/sections/About';
import { ServiceArea } from '@/components/sections/ServiceArea';
import { ContactForm } from '@/components/sections/ContactForm';
import { FAQ } from '@/components/sections/FAQ';
import { SafetyCTA } from '@/components/sections/SafetyCTA';
import { Footer } from '@/components/sections/Footer';
import { MobileBottomBar } from '@/components/sections/MobileBottomBar';

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <EmergencyBanner />
        <Services />
        <EVSection />
        <PanelSection />
        <WhyUs />
        <HowItWorks />
        <Reviews />
        <ReviewHighlight />
        <About />
        <ServiceArea />
        <ContactForm />
        <FAQ />
        <SafetyCTA />
      </main>
      <Footer />
      <MobileBottomBar />
    </div>
  );
}
