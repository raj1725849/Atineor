import Hero from "@/components/home/Hero";
import MarqueeBar from "@/components/home/MarqueeBar";
import ServicesSection from "@/components/home/ServicesSection";
import AboutSection from "@/components/home/AboutSection";
import ProcessSection from "@/components/home/ProcessSection";
import ResultsSection from "@/components/home/ResultsSection";
import SelectedWork from "@/components/home/SelectedWork";
import FAQSection from "@/components/home/FAQSection";
import CTASection from "@/components/home/CTASection";

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <MarqueeBar />
      <ServicesSection />
      <AboutSection />
      <ProcessSection />
      <ResultsSection />
      <SelectedWork />
      <FAQSection />
      <CTASection />
    </div>
  );
}

