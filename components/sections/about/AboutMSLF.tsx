"use client";

import AnimatedSection from "@/components/ui/AnimatedSection";
import MughalBorder from "@/components/ui/MughalBorder";
import PatternOverlay from "@/components/ui/PatternOverlay";
import Image from "next/image";

export default function AboutMSLF() {
  return (
    <section className="relative py-24 md:py-32 bg-gradient-to-b from-ivory to-warm-beige overflow-hidden">
      {/* Decorative Border Top */}
      <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-transparent via-gold to-transparent" />
      
      {/* Background Pattern */}
      <PatternOverlay pattern="floral" opacity={0.02} />
      
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          {/* Text Content */}
          <AnimatedSection direction="left" delay={0.2}>
            <div className="space-y-6">
              <div>
                <h2 className="font-heading text-4xl md:text-5xl font-bold text-burgundy mb-4">
                  Mahindra Sanatkada Lucknow Festival
                </h2>
                <div className="w-24 h-1 bg-gold mb-6" />
              </div>
              
              <p className="font-body text-lg md:text-xl text-foreground/80 leading-relaxed">
                The Mahindra Sanatkada Lucknow Festival (MSLF) is an annual celebration of Lucknowi heritage, art, and culture. Since its inception in 2010, MSLF has been dedicated to preserving and promoting the rich traditions of Awadh through immersive experiences in music, dance, culinary arts, and craftsmanship.
              </p>
              
              <p className="font-body text-lg md:text-xl text-foreground/80 leading-relaxed">
                Each year, the festival brings together artists, artisans, musicians, dancers, chefs, and cultural enthusiasts from across India and beyond to celebrate the timeless elegance and cultural richness of Lucknow. Through curated performances, workshops, exhibitions, and culinary experiences, MSLF creates a platform for the preservation and evolution of Lucknowi traditions.
              </p>
              
              <div className="pt-6 space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-3 h-3 bg-gold rounded-full mt-2 flex-shrink-0" />
                  <div>
                    <p className="font-heading font-semibold text-xl text-burgundy mb-1">16 Years of Heritage</p>
                    <p className="font-body text-base text-foreground/70">
                      Continuously celebrating Lucknowi culture since 2010
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-3 h-3 bg-gold rounded-full mt-2 flex-shrink-0" />
                  <div>
                    <p className="font-heading font-semibold text-xl text-burgundy mb-1">Annual Celebration</p>
                    <p className="font-body text-base text-foreground/70">
                      A week-long festival held every February in Lucknow
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-3 h-3 bg-gold rounded-full mt-2 flex-shrink-0" />
                  <div>
                    <p className="font-heading font-semibold text-xl text-burgundy mb-1">Cultural Platform</p>
                    <p className="font-body text-base text-foreground/70">
                      Showcasing music, dance, food, crafts, and literature
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Image with Decorative Frame */}
          <AnimatedSection direction="right" delay={0.4}>
            <div className="relative">
              {/* Ornate Frame */}
              <div className="relative border-4 border-gold bg-white p-4 shadow-2xl">
                <MughalBorder />
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1548013146-72479768bada?w=800&h=1000&fit=crop"
                    alt="Lucknow Heritage"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-burgundy/20 to-transparent" />
                </div>
                
                {/* Caption */}
                <div className="absolute -bottom-6 -right-6 bg-burgundy text-ivory px-6 py-3 border-2 border-gold shadow-lg">
                  <p className="font-heading text-sm md:text-base font-semibold">
                    Since 2010
                  </p>
                </div>
              </div>

              {/* Decorative Background Element */}
              <div className="absolute -top-8 -left-8 w-32 h-32 border-2 border-gold/30 -z-10" />
              <div className="absolute -bottom-8 -right-8 w-32 h-32 border-2 border-burgundy/30 -z-10" />
            </div>
          </AnimatedSection>
        </div>
      </div>

      {/* Decorative Border Bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-transparent via-gold to-transparent" />
    </section>
  );
}

