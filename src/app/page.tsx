import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import BentoFeatures from "@/components/BentoFeatures";
import StickyAppDemo from "@/components/StickyAppDemo";
import CommandCenter from "@/components/CommandCenter";
import ExplodedView from "@/components/ExplodedView";
import ImpactSection from "@/components/ImpactSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <BentoFeatures />
        <StickyAppDemo />
        <CommandCenter />
        <ExplodedView />
        <ImpactSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
