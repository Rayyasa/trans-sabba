import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import HighlightSection from "@/components/Highlight";
import Image from "next/image";
export default function Home() {
  return (
    <div className="min-h-[1000px]">
      <Navbar logoSrc="/logo.png" logoAlt="TSG" />
      <HeroSection />
      <HighlightSection />
    </div>
  );
}
