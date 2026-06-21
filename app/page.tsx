import ScrollProgress from "./components/ScrollProgress";
import SiteHeader from "./components/SiteHeader";
import Hero from "./components/Hero";
import TechMarquee from "./components/TechMarquee";
import HowItWorks from "./components/HowItWorks";
import Features from "./components/Features";
import Quickstart from "./components/Quickstart";
import ResponsibleUse from "./components/ResponsibleUse";
import FinalCta from "./components/FinalCta";
import SiteFooter from "./components/SiteFooter";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <TechMarquee />
        <HowItWorks />
        <Features />
        <Quickstart />
        <ResponsibleUse />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  );
}
