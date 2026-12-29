import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { Manifesto } from "@/components/Manifesto";
import { Nav } from "@/components/Nav";
import { Services } from "@/components/Services";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Stack } from "@/components/Stack";
import { Ticker } from "@/components/Ticker";
import { Work } from "@/components/Work";

export default function Home() {
  return (
    <>
      <JsonLd />
      <SmoothScroll />
      <Ticker />
      <Nav />
      <main id="main">
        <Hero />
        <Manifesto />
        <Work />
        <Stack />
        <Services />
        <About />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
