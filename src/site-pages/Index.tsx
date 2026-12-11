import Layout from "@/components/layout/Layout";
import HeroSection from "@/components/home/HeroSection";
import ProofStrip from "@/components/home/ProofStrip";
import ServicesPreview from "@/components/home/ServicesPreview";
import FeaturedWork from "@/components/home/FeaturedWork";
import StatsCounter from "@/components/home/StatsCounter";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import CTASection from "@/components/home/CTASection";


const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <ProofStrip />
      <FeaturedWork />
      <ServicesPreview />
      <StatsCounter />
      <TestimonialsSection />
      <CTASection />
    </Layout>
  );
};

export default Index;
