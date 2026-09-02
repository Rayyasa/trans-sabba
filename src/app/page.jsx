import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import HighlightSection from "@/components/Highlight";
import Image from "next/image";
import WhyUsSection from "@/components/ReasonSection";
import ServicesTrustedSection from "@/components/ServiceSection";
export default function Home() {
  return (
    <div className="min-h-[1000px]">
      <Navbar logoSrc="/logo.png" logoAlt="TSG" />
      <HeroSection />
      <HighlightSection />
      <WhyUsSection />
      <ServicesTrustedSection />
    </div>
  );
}
