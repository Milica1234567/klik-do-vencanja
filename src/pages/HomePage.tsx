import { useCallback, useEffect, useRef } from "react";
import "../reference/styles/base.css";
import { useReveal } from "../reference/hooks/useReveal";
import Nav from "../reference/components/Nav";
import Hero from "../reference/components/Hero";
import QuestionsScene from "../reference/components/QuestionsScene";
import CarouselSection from "../reference/components/CarouselSection";
import WhySection from "../reference/components/WhySection";
import HowItWorksSection from "../reference/components/HowItWorksSection";
import type { HowItWorksHandle } from "../reference/components/HowItWorksSection";
import PricingSection from "../reference/components/PricingSection";
import ContactSection from "../reference/components/ContactSection";
import FooterSection from "../reference/components/FooterSection";
import LiveInviteModal from "../reference/components/LiveInviteModal";

function HomePage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const howRef = useRef<HowItWorksHandle>(null);

  useEffect(() => {
    document.documentElement.classList.add("kdv-ref");
    document.body.classList.add("kdv-ref");
    return () => {
      document.documentElement.classList.remove("kdv-ref");
      document.body.classList.remove("kdv-ref");
      document.body.classList.remove("onhero");
    };
  }, []);

  const handleDemoEnter = useCallback((id: string) => {
    howRef.current?.triggerDemo(id);
  }, []);

  useReveal(pageRef, handleDemoEnter);

  return (
    <div className="kdv-page" ref={pageRef}>
      <Nav />
      <Hero />
      <QuestionsScene />
      <CarouselSection />
      <WhySection />
      <HowItWorksSection ref={howRef} />
      <PricingSection />
      <ContactSection />
      <FooterSection />
      <LiveInviteModal theme={null} onClose={() => {}} />
    </div>
  );
}

export default HomePage;
