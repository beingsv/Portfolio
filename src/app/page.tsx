import Contact from "@/components/Contact";
import Credentials from "@/components/Credentials";
import Experience from "@/components/Experience";
import Hero from "@/components/Hero";
import ImpactStats from "@/components/ImpactStats";
import Projects from "@/components/Projects";
import SiteHeader from "@/components/SiteHeader";
import StackMarquee from "@/components/StackMarquee";
import Toolkit from "@/components/Toolkit";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <StackMarquee />
        <ImpactStats />
        <Experience />
        <Projects />
        <Toolkit />
        <Credentials />
      </main>
      <Contact />
    </>
  );
}
