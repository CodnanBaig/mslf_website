import Navigation from "@/components/sections/Navigation";
import Footer from "@/components/sections/Footer";
import ArchiveHero from "@/components/sections/archive/ArchiveHero";
import ArchiveGrid from "@/components/sections/archive/ArchiveGrid";
import ArchiveHighlights from "@/components/sections/archive/ArchiveHighlights";
import ArchiveCTA from "@/components/sections/archive/ArchiveCTA";

export const metadata = {
  title: "Archive | Mahindra Sanatkada Lucknow Festival",
  description:
    "Relive every edition of the Mahindra Sanatkada Lucknow Festival with posters, themes, and highlights from 2010 to 2025.",
};

export default function ArchivePage() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen">
        <ArchiveHero />
        <ArchiveGrid />
        <ArchiveHighlights />
        <ArchiveCTA />
      </main>
      <Footer />
    </>
  );
}

