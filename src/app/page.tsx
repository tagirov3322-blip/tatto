import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Portfolio from "@/components/Portfolio";
import Artists from "@/components/Artists";
import TattooPricing from "@/components/TattooPricing";
import PiercingPricing from "@/components/PiercingPricing";
import Training from "@/components/Training";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Portfolio />
        <Artists />
        <TattooPricing />
        <PiercingPricing />
        <Training />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
