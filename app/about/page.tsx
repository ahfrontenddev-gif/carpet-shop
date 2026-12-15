import Hero from "@/components/about/Hero";
import OurStory from "@/components/about/OurStory";
import Features from "@/components/about/Features";
import Heritage from "@/components/about/Heritage";

export default function AboutPage() {
  return (
    <main className="container section-space">
      <Hero />
      <OurStory />
      <Features />
      <Heritage />
    </main>
  );
}
