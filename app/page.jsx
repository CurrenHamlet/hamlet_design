import About from "@/components/About";
import Hero from "@/components/Hero";
import PhotoBand from "@/components/PhotoBand";
import PhotoPreview from "@/components/PhotoPreview";
import Projects from "@/components/Projects";
import Services from "@/components/Services";

export default function Home() {
  return (
    <main>
      <Hero />
      <Services />
      <PhotoBand />
      <About />
      <Projects />
      <PhotoPreview />
    </main>
  );
}
