import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ServiceBar from './components/ServiceBar';
import StatsCounter from './components/StatsCounter';
import BentoGrid from './components/BentoGrid';
import PricingSection from './components/PricingSection';
import ProcessSection from './components/ProcessSection';
import RegistrationForm from './components/RegistrationForm';
import FAQSection from './components/FAQSection';
import Footer from './components/Footer';
import FloatingCTA from './components/FloatingCTA';

export default function App() {
  const [selectedPackageName, setSelectedPackageName] = useState('');

  return (
    <div className="bg-background text-on-surface font-sans selection:bg-primary-fixed selection:text-on-primary-fixed min-h-screen flex flex-col">
      {/* Navigation Header */}
      <Header />

      {/* Main Sections */}
      <main className="flex-grow">
        {/* Full-screen Hero Banner */}
        <Hero />

        {/* Logo and Service Carousel Row */}
        <ServiceBar />

        {/* Dynamic Business Statistics Indicators */}
        <StatsCounter />

        {/* Bento Grid: Core Value Propositions */}
        <BentoGrid />

        {/* Interactive Pricing Plan grid */}
        <PricingSection onSelectPackage={setSelectedPackageName} />

        {/* 5-step interactive process chart */}
        <ProcessSection />

        {/* Leads Registration Lead Form */}
        <RegistrationForm selectedPackageName={selectedPackageName} />

        {/* Accordion list FAQ */}
        <FAQSection />
      </main>

      {/* Brand Information Footer */}
      <Footer />

      {/* Floating Action Buttons / Sticky bar */}
      <FloatingCTA />
    </div>
  );
}
