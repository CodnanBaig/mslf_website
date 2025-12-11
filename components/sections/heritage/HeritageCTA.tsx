"use client";

import AnimatedSection from "@/components/ui/AnimatedSection";
import PatternOverlay from "@/components/ui/PatternOverlay";
import Button from "@/components/ui/Button";

export default function HeritageCTA() {
  return (
    <section className="relative py-24 md:py-32 bg-gradient-to-br from-burgundy via-deep-maroon to-burgundy overflow-hidden">
      <PatternOverlay pattern="paisley" opacity={0.1} className="text-gold" />

      <div className="container mx-auto px-6 relative z-10">
        <AnimatedSection className="text-center">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-ivory mb-4">
            Experience Lucknowi Heritage at MSLF
          </h2>
          <div className="w-32 h-1 bg-gold mx-auto mb-6" />
          <p className="font-body text-lg md:text-xl text-ivory/85 max-w-3xl mx-auto mb-10 leading-relaxed">
            Book your passes, explore the archive, and join us in celebrating the living traditions of Awadh.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button href="/#passes" variant="primary" className="w-full sm:w-auto">
              Get Passes
            </Button>
            <Button href="/#archive" variant="secondary" className="w-full sm:w-auto">
              View Archive
            </Button>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

