import Hero from "@/components/Hero";
import Introduction from "@/components/Introduction";
import FeaturedExhibits from "@/components/FeaturedExhibits";
import CallToAction from "@/components/CallToAction";

export default function Home() {
  return (
    <div className="overflow-hidden">
      <Hero />
      <Introduction />
      <FeaturedExhibits />
      <CallToAction />
    </div>
  );
}
