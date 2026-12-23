
import Hero from "@/components/home/Hero";
import HowItWorks from "@/components/home/HowItWorks";
import FeaturedPackages from "@/components/home/FeaturedPackages";
import HomeHighlights from "@/components/home/HomeHighlights";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedPackages />
      <HowItWorks />
      <HomeHighlights />
    </>
  );
}
