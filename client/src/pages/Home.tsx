import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import PlatformOverview from "@/components/PlatformOverview";
import DataPipelineFlow from "@/components/DataPipelineFlow";
import ReportsSection from "@/components/ReportsSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <PlatformOverview />
      <DataPipelineFlow />
      <ReportsSection />
      <Footer />
    </div>
  );
}
