import { FeatureSection } from "./components/FeatureSection";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { Playground } from "./components/Playground";
import { ResourceSection } from "./components/ResourceSection";
import { WorkflowSection } from "./components/WorkflowSection";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-slate-50 to-slate-100 text-slate-900">
      <Header />
      <main>
        <HeroSection />
        <FeatureSection />
        <Playground />
        <WorkflowSection />
        <ResourceSection />
      </main>
      <Footer />
    </div>
  );
}
