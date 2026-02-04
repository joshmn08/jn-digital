import PrismaticBackground from '@/components/PrismaticBackground';
import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import StatementSection from '@/components/StatementSection';
import ProblemsSection from '@/components/ProblemsSection';
import ServicesSection from '@/components/ServicesSection';
import ProcessSection from '@/components/ProcessSection';
import WhySection from '@/components/WhySection';
import AboutSection from '@/components/AboutSection';
import TestimonialSection from '@/components/TestimonialSection';
import CTASection from '@/components/CTASection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <PrismaticBackground />
      <Navigation />
      <HeroSection />
      <StatementSection />
      <ProblemsSection />
      <ServicesSection />
      <ProcessSection />
      <WhySection />
      <AboutSection />
      <TestimonialSection />
      <CTASection />
      <Footer />
    </>
  );
}
