"use client";

import AnimatedSection from "@/components/ui/AnimatedSection";
import PatternOverlay from "@/components/ui/PatternOverlay";
import { festivalData } from "@/lib/data";

export default function HeritageTimeline() {
  const highlights = festivalData.archive.slice(0, 6);

  return (
    <section className="relative py-24 md:py-32 bg-gradient-to-b from-cream via-ivory to-warm-beige overflow-hidden">
      <PatternOverlay pattern="geometric" opacity={0.03} />

      <div className="container mx-auto px-6">
        <AnimatedSection className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-burgundy mb-4">
            Festival Heritage Timeline
          </h2>
          <div className="w-32 h-1 bg-gold mx-auto mb-6" />
          <p className="font-body text-lg md:text-xl text-foreground/70 max-w-3xl mx-auto">
            A glimpse of the themes that have celebrated Lucknowi culture over the years.
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {highlights.map((item, index) => (
            <AnimatedSection key={item.year} delay={0.1 * index}>
              <div className="relative h-full border-4 border-gold bg-white shadow-xl hover:shadow-2xl transition-shadow duration-300">
                <div
                  className="h-48 bg-cover bg-center"
                  style={{ backgroundImage: `url(${item.image})` }}
                >
                  <div className="h-full w-full bg-gradient-to-t from-burgundy/50 to-transparent" />
                </div>
                <div className="p-6">
                  <p className="font-heading text-2xl font-bold text-burgundy mb-2">
                    {item.year}
                  </p>
                  <div className="w-12 h-1 bg-gold mb-3" />
                  <p className="font-body text-base text-foreground/80 leading-relaxed">
                    {item.theme}
                  </p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

