import LandingContent from "@/components/LandingContent";
import LandingHero from "@/components/LandingHero";
import LandingNavBar from "@/components/LandingNavBar";

export default function LandingPage() {
  return (
    <div className="h-full ">
      <LandingNavBar />
      <LandingHero />
      <LandingContent />
    </div>
  );
}
