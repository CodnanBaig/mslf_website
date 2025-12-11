"use client";

import AnimatedSection from "@/components/ui/AnimatedSection";
import PatternOverlay from "@/components/ui/PatternOverlay";

export default function ArchiveHighlights() {
  const highlights = [
    {
      title: "Music & Dance",
      desc: "Classical gharanas, kathak baithaks, sufi evenings, and contemporary collaborations.",
      icon: "🎶",
    },
    {
      title: "Culinary Legends",
      desc: "Bawarchi Tola, slow-cooked dum pukht, kebabs, sheermal, and heritage sweets.",
      icon: "🍲",
    },
    {
      title: "Craftsmanship",
      desc: "Chikankari, zardozi, ittar, pottery, and artisan showcases from Awadh.",
      icon: "🧵",
    },
    {
      title: "Storytelling",
      desc: "Walks, talks, film screenings, and oral histories that bring Lucknow’s lanes alive.",
      icon: "📜",
    },
  ];

  return (
    <section className="relative py-24 md:py-32 bg-gradient-to-b from-warm-beige via-ivory to-cream overflow-hidden">
      <PatternOverlay pattern="floral" opacity={0.03} />

      <div className="container mx-auto px-6">
        <AnimatedSection className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-burgundy mb-4">
            What the Archive Captures
          </h2>
          <div className="w-32 h-1 bg-gold mx-auto mb-6" />
          <p className="font-body text-lg md:text-xl text-foreground/70 max-w-3xl mx-auto">
            Signature experiences that define every edition of MSLF.
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {highlights.map((item, idx) => (
            <AnimatedSection key={idx} delay={0.1 * idx}>
              <div className="h-full bg-white border-2 border-gold/40 hover:border-gold transition-colors duration-300 p-6 shadow-md hover:shadow-xl text-center">
                <div className="text-5xl mb-4">{item.icon}</div>
                <h3 className="font-heading text-xl font-bold text-burgundy mb-2">{item.title}</h3>
                <div className="w-12 h-1 bg-gold mx-auto mb-3" />
                <p className="font-body text-sm text-foreground/70 leading-relaxed">{item.desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

