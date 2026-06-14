"use client";

import ContactSection from "@/components/ContactSection";
import FeaturedVehiclesSection from "@/components/FeaturedVehiclesSection";
import HeroSection from "@/components/HeroSection";
import ProcessSection from "@/components/ProcessSection";
import ServicesSection from "@/components/ServicesSection";
import TrustSection from "@/components/TrustSection";
import WhySection from "@/components/WhySection";

const ErrandBoyWebsite = () => {
  return (
    <div className="min-h-screen bg-white">
      <HeroSection />
      <TrustSection />
      <ServicesSection />
      <ProcessSection />
      <FeaturedVehiclesSection />
      <WhySection />
      <ContactSection />
    </div>
  );
};

export default ErrandBoyWebsite;
