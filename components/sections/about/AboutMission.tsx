"use client";

import AnimatedSection from "@/components/ui/AnimatedSection";
import PatternOverlay from "@/components/ui/PatternOverlay";

export default function AboutMission() {
  return (
    <section className="relative py-24 md:py-32 bg-gradient-to-b from-warm-beige via-burgundy/5 to-cream overflow-hidden">
      {/* Background Pattern */}
      <PatternOverlay pattern="floral" opacity={0.04} />
      
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          {/* Section Header */}
          <AnimatedSection className="text-center mb-16">
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-burgundy mb-4">
              Our Mission & Vision
            </h2>
            <div className="w-32 h-1 bg-gold mx-auto mb-6" />
          </AnimatedSection>

          {/* Mission & Vision Cards */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {/* Mission */}
            <AnimatedSection delay={0.2}>
              <div className="bg-white border-4 border-gold p-8 shadow-xl h-full">
                <div className="text-center mb-6">
                  <div className="text-6xl mb-4">🎯</div>
                  <h3 className="font-heading text-3xl font-bold text-burgundy mb-3">
                    Mission
                  </h3>
                  <div className="w-16 h-1 bg-gold mx-auto" />
                </div>
                
                <p className="font-body text-lg text-foreground/80 leading-relaxed text-center">
                  To preserve, promote, and celebrate the rich cultural heritage of Lucknow and Awadh through an annual festival that brings together artists, artisans, musicians, dancers, chefs, and cultural enthusiasts from across India and beyond.
                </p>
                
                <div className="mt-6 pt-6 border-t-2 border-gold/30">
                  <ul className="space-y-3">
                    {[
                      "Preserve traditional arts and crafts",
                      "Promote contemporary cultural expression",
                      "Create platforms for artists and artisans",
                      "Foster cultural exchange and dialogue",
                    ].map((item, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-gold rounded-full mt-2 flex-shrink-0" />
                        <span className="font-body text-base text-foreground/70">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </AnimatedSection>

            {/* Vision */}
            <AnimatedSection delay={0.4}>
              <div className="bg-burgundy border-4 border-gold p-8 shadow-xl h-full text-ivory">
                <div className="text-center mb-6">
                  <div className="text-6xl mb-4">✨</div>
                  <h3 className="font-heading text-3xl font-bold text-gold mb-3">
                    Vision
                  </h3>
                  <div className="w-16 h-1 bg-gold mx-auto" />
                </div>
                
                <p className="font-body text-lg text-ivory/90 leading-relaxed text-center">
                  To establish MSLF as the premier cultural festival of India, recognized globally for its celebration of Lucknowi heritage, while ensuring that the traditions of Awadh continue to thrive and evolve for generations to come.
                </p>
                
                <div className="mt-6 pt-6 border-t-2 border-gold/30">
                  <ul className="space-y-3">
                    {[
                      "Global recognition for Lucknowi culture",
                      "Sustainable preservation of heritage",
                      "Innovation within tradition",
                      "Cultural education and awareness",
                    ].map((item, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-gold rounded-full mt-2 flex-shrink-0" />
                        <span className="font-body text-base text-ivory/80">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* Values */}
          <AnimatedSection delay={0.6}>
            <div className="bg-white border-4 border-gold p-8 md:p-12 shadow-xl">
              <h3 className="font-heading text-3xl md:text-4xl font-bold text-burgundy mb-8 text-center">
                Our Core Values
              </h3>
              
              <div className="grid md:grid-cols-4 gap-6">
                {[
                  { icon: "🎨", title: "Heritage", desc: "Preserving traditions" },
                  { icon: "🌟", title: "Excellence", desc: "Quality in all we do" },
                  { icon: "🤝", title: "Community", desc: "Building connections" },
                  { icon: "💡", title: "Innovation", desc: "Evolving traditions" },
                ].map((value, index) => (
                  <div
                    key={index}
                    className="text-center p-6 border-2 border-gold/30 hover:border-gold transition-colors duration-300"
                  >
                    <div className="text-5xl mb-4">{value.icon}</div>
                    <h4 className="font-heading text-xl font-bold text-burgundy mb-2">
                      {value.title}
                    </h4>
                    <div className="w-12 h-1 bg-gold mx-auto mb-3" />
                    <p className="font-body text-sm text-foreground/70">
                      {value.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}

