"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import BentoGrid from "@/components/BentoGrid";
import HowItWorks from "@/components/HowItWorks";
import WhyUs from "@/components/WhyUs";
import RatesSection from "@/components/RatesSection";
import Footer from "@/components/Footer";

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [showBookingModal, setShowBookingModal] = useState(false);

  const handleFindLabor = () => {
    // Scroll to rates section
    document.getElementById('contractors')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleViewRates = () => {
    // Scroll to rates section
    document.getElementById('contractors')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleBookNow = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setShowBookingModal(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection
        onFindLabor={handleFindLabor}
        onViewRates={handleViewRates}
      />
      <BentoGrid />
      <HowItWorks />
      <WhyUs />
      <RatesSection onBook={handleBookNow} />
      <Footer />
    </div>
  );
}