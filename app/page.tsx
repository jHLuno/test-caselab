import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import RTSRevolution from "@/components/RTSRevolution";
import HowWeOperate from "@/components/HowWeOperate";
import OurAdvantage from "@/components/OurAdvantage";
import ProductionCarousel from "@/components/ProductionCarousel";
import Testimonials from "@/components/Testimonials";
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
        <RTSRevolution />
        <HowWeOperate />
        <OurAdvantage />
        <ProductionCarousel />
        <Testimonials />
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
