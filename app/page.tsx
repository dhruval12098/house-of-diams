import HeroSection from "@/components/homepage/HeroSection";
import Marquee from "@/components/homepage/Marquee";
import DiamondInfo from "@/components/homepage/DiamondInfo";
import Collection from "@/components/homepage/Collection";
import Metrics from "@/components/homepage/Metrics";
import MoreThanDiamond from "@/components/homepage/MoreThanDiamond";
import Testimonial from "@/components/homepage/Testimonial";

const HomePage = () => {
  return (
    <main className="w-full">
      <HeroSection />
      <Marquee />
      <DiamondInfo />
      <Collection />
      <Metrics />
      
      <Testimonial />
    </main>
  );
};

export default HomePage;
