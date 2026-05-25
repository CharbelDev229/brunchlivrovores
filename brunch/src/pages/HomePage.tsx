import ReflectionHub from "@/components/ReflectionHub";
import HeroSection from "@/features/home/HeroSection";
import ThematicSection from "@/features/home/ThematicSection";
import ConceptSection from "@/features/home/ConceptSection";
import TestimonialsSection from "@/features/home/TestimonialsSection";
import PartnersSection from "@/features/home/PartnersSection";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen pt-20 md:pt-20">
      <HeroSection />
      <ThematicSection />
      <ConceptSection />
      <ReflectionHub />
      <TestimonialsSection />
      <PartnersSection />
    </div>
  );
}

