import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import KeyBenefits from "@/components/KeyBenefits";
import ProductionCarousel from "@/components/ProductionCarousel";
import Testimonials from "@/components/Testimonials";
import VideoSection from "@/components/VideoSection";
import BusinessModel from "@/components/BusinessModel";
import ComparisonTable from "@/components/ComparisonTable";
import Solutions from "@/components/Solutions";
import Industries from "@/components/Industries";
import Mission from "@/components/Mission";
import TechFeatures from "@/components/TechFeatures";
import CTACards from "@/components/CTACards";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        <Hero />
        <KeyBenefits />
        <ProductionCarousel />
        <Testimonials />
        <VideoSection />
        <BusinessModel />
        <ComparisonTable />
        <Solutions />
        <Industries />
        <Mission />
        <TechFeatures />
        <CTACards />
      </main>
      <Footer />
    </>
  );
}
