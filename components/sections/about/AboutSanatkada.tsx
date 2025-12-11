"use client";

import AnimatedSection from "@/components/ui/AnimatedSection";
import MughalBorder from "@/components/ui/MughalBorder";
import PatternOverlay from "@/components/ui/PatternOverlay";
import Image from "next/image";

export default function AboutSanatkada() {
  return (
    <section className="relative py-24 md:py-32 bg-gradient-to-b from-cream via-ivory to-warm-beige overflow-hidden">
      {/* Background Pattern */}
      <PatternOverlay pattern="paisley" opacity={0.02} />
      
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          {/* Section Header */}
          <AnimatedSection className="text-center mb-16">
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-burgundy mb-4">
              Sanatkada Trust
            </h2>
            <p className="font-heading text-2xl md:text-3xl text-deep-maroon mb-4 font-semibold">
              سنتکدا ٹرسٹ
            </p>
            <div className="w-32 h-1 bg-gold mx-auto mb-6" />
            <p className="font-body text-lg md:text-xl text-foreground/70 max-w-3xl mx-auto">
              The Organizing Force Behind MSLF
            </p>
          </AnimatedSection>

          {/* Content */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <AnimatedSection direction="left" delay={0.2}>
              <div className="space-y-6">
                <div className="relative border-4 border-gold bg-white p-8 shadow-xl">
                  <MughalBorder />
                  
                  <p className="font-body text-lg md:text-xl text-foreground/80 leading-relaxed mb-4">
                    Sanatkada Trust, Lucknow, is the organizing body behind the Mahindra Sanatkada Lucknow Festival. Established with a vision to preserve and promote the rich cultural heritage of Lucknow and Awadh, the Trust has been at the forefront of cultural preservation and promotion.
                  </p>
                  
                  <p className="font-body text-lg md:text-xl text-foreground/80 leading-relaxed mb-4">
                    The Trust works tirelessly to ensure that the traditions, arts, crafts, music, dance, and culinary heritage of Lucknow continue to thrive and evolve. Through MSLF and other initiatives, Sanatkada Trust creates platforms for artists, artisans, and cultural practitioners to showcase their work and connect with audiences.
                  </p>
                  
                  <div className="pt-6 border-t-2 border-gold/30">
                    <p className="font-heading text-xl font-semibold text-burgundy mb-2">
                      Our Commitment
                    </p>
                    <p className="font-body text-base text-foreground/70 italic">
                      &ldquo;To preserve the living traditions of Lucknow and ensure they are passed on to future generations while creating opportunities for contemporary expression and innovation.&rdquo;
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            {/* Image */}
            <AnimatedSection direction="right" delay={0.4}>
              <div className="relative">
                <div className="relative aspect-[3/4] overflow-hidden border-4 border-gold shadow-xl">
                  <Image
                    src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&h=800&fit=crop"
                    alt="Sanatkada Trust"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-burgundy/40 to-transparent" />
                </div>
                
                {/* Decorative Badge */}
                <div className="absolute -bottom-6 -left-6 bg-gold text-burgundy px-8 py-4 border-2 border-burgundy shadow-lg">
                  <p className="font-heading text-lg font-bold">
                    Organizing Trust
                  </p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
}

