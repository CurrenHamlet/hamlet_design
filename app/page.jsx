import About from "@/components/About";
import Hero from "@/components/Hero";
import PhotoBand from "@/components/PhotoBand";
import Services from "@/components/Services";

export default function Home() {
  return (
    <main>
      <Hero />
      <Services />
      <PhotoBand />
      <About />
    </main>
  );
}
