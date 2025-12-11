import Navigation from "@/components/sections/Navigation";
import Footer from "@/components/sections/Footer";
import AboutHero from "@/components/sections/about/AboutHero";
import AboutMSLF from "@/components/sections/about/AboutMSLF";
import AboutMahindra from "@/components/sections/about/AboutMahindra";
import AboutSanatkada from "@/components/sections/about/AboutSanatkada";
import AboutMission from "@/components/sections/about/AboutMission";
import AboutStats from "@/components/sections/about/AboutStats";

export const metadata = {
  title: "About MSLF | Mahindra Sanatkada Lucknow Festival",
  description: "Learn about the Mahindra Sanatkada Lucknow Festival, its mission, history, and the organizations behind this celebration of Lucknowi heritage.",
};

export default function AboutPage() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen">
        <AboutHero />
        <AboutMSLF />
        <AboutMahindra />
        <AboutSanatkada />
        <AboutMission />
        <AboutStats />
      </main>
      <Footer />
    </>
  );
}

