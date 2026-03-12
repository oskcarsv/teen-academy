import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/landing/Hero";
import StatsSection from "@/components/landing/StatsSection";
import CoursesSection from "@/components/landing/CoursesSection";
import FeaturesSection from "@/components/landing/FeaturesSection";
import ParentsSection from "@/components/landing/ParentsSection";
import CTASection from "@/components/landing/CTASection";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <StatsSection />
      <CoursesSection />
      <FeaturesSection />
      <ParentsSection />
      <CTASection />
      <Footer />
    </>
  );
}
