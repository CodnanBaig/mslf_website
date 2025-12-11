import Navigation from "@/components/sections/Navigation";
import Footer from "@/components/sections/Footer";
import HeritageHero from "@/components/sections/heritage/HeritageHero";
import HeritageThemes from "@/components/sections/heritage/HeritageThemes";
import HeritageExperience from "@/components/sections/heritage/HeritageExperience";
import HeritageTimeline from "@/components/sections/heritage/HeritageTimeline";
import HeritageCTA from "@/components/sections/heritage/HeritageCTA";

export const metadata = {
  title: "Heritage | Mahindra Sanatkada Lucknow Festival",
  description:
    "Explore Lucknowi heritage: music, dance, culinary arts, crafts, and stories that define the Mahindra Sanatkada Lucknow Festival.",
};

export default function HeritagePage() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen">
        <HeritageHero />
        <HeritageThemes />
        <HeritageExperience />
        <HeritageTimeline />
        <HeritageCTA />
      </main>
      <Footer />
    </>
  );
}

