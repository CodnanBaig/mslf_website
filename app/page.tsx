import Navigation from "@/components/sections/Navigation";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Heritage from "@/components/sections/Heritage";
import Archive from "@/components/sections/Archive";
import CTABanner from "@/components/sections/CTABanner";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen">
        <Hero />
        <About />
        <Heritage />
        <Archive />
        <CTABanner />
        <Footer />
      </main>
    </>
  );
}
