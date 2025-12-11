"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";
import PatternOverlay from "@/components/ui/PatternOverlay";
import { festivalData } from "@/lib/data";
import Image from "next/image";
import { useRef } from "react";

export default function Heritage() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);

  return (
    <section id="heritage" ref={sectionRef} className="relative py-24 md:py-32 bg-gradient-to-b from-warm-beige via-sage-green/10 to-cream overflow-hidden">
      {/* Background Pattern */}
      <PatternOverlay pattern="floral" opacity={0.04} />
      
      <div className="container mx-auto px-6">
        {/* Section Title */}
        <AnimatedSection className="text-center mb-16 md:mb-24">
          <h2 className="font-heading text-5xl md:text-7xl font-bold text-burgundy mb-6">
            Tehzeeb-e-Lucknow
          </h2>
          <p className="font-heading text-3xl md:text-4xl text-deep-maroon mb-4">
            تہذیبِ لکھنؤ
          </p>
          <div className="w-32 h-1 bg-gold mx-auto mb-6" />
          <p className="font-body text-lg md:text-xl text-foreground/70 max-w-3xl mx-auto leading-relaxed">
            Immerse yourself in the timeless traditions that define the cultural soul of Lucknow
          </p>
        </AnimatedSection>

        {/* Heritage Cards Grid */}
        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          {festivalData.heritage.map((item, index) => {
            const isEven = index % 2 === 0;
            const yTransform = isEven ? y1 : y2;
            
            return (
              <AnimatedSection key={index} delay={0.1 * index}>
                <motion.div
                  style={{ y: yTransform }}
                  className="group relative bg-white border-4 border-gold/50 hover:border-gold transition-all duration-500 overflow-hidden shadow-xl hover:shadow-2xl"
                >
                  {/* Image */}
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-burgundy via-burgundy/50 to-transparent opacity-80" />
                    
                    {/* Urdu Title Overlay */}
                    <div className="absolute top-6 right-6">
                      <p className="font-heading text-4xl md:text-5xl font-bold text-gold drop-shadow-lg">
                        {item.titleUrdu}
                      </p>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="relative p-8 bg-gradient-to-b from-ivory to-warm-beige">
                    {/* Decorative Corner */}
                    <div className="absolute top-0 left-0 w-16 h-16">
                      <svg viewBox="0 0 80 80" className="w-full h-full text-gold opacity-60">
                        <path d="M0,0 L80,0 L0,80 Z" fill="currentColor" />
                      </svg>
                    </div>

                    <h3 className="font-heading text-3xl md:text-4xl font-bold text-burgundy mb-2 relative z-10">
                      {item.title}
                    </h3>
                    
                    <p className="font-body text-lg text-deep-maroon mb-4 font-semibold italic">
                      {item.subtitle}
                    </p>
                    
                    <div className="w-16 h-1 bg-gold mb-4" />
                    
                    <p className="font-body text-base md:text-lg text-foreground/70 leading-relaxed">
                      {item.description}
                    </p>

                    {/* Decorative Bottom Element */}
                    <div className="mt-6 flex items-center gap-2">
                      <div className="w-2 h-2 bg-gold rounded-full" />
                      <div className="w-4 h-2 bg-gold rounded-full" />
                      <div className="w-2 h-2 bg-gold rounded-full" />
                    </div>
                  </div>

                  {/* Hover Effect Overlay */}
                  <div className="absolute inset-0 border-4 border-transparent group-hover:border-antique-gold transition-all duration-500 pointer-events-none" />
                </motion.div>
              </AnimatedSection>
            );
          })}
        </div>

        {/* Bottom Decorative Text */}
        <AnimatedSection className="mt-20 text-center" delay={0.8}>
          <div className="inline-block relative">
            <p className="font-heading text-2xl md:text-3xl text-burgundy font-semibold px-12 py-6 border-y-4 border-gold">
              Experience the Living Traditions of Awadh
            </p>
            
            {/* Decorative Corner Dots */}
            <div className="absolute -top-2 -left-2 w-4 h-4 bg-gold rounded-full" />
            <div className="absolute -top-2 -right-2 w-4 h-4 bg-gold rounded-full" />
            <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-gold rounded-full" />
            <div className="absolute -bottom-2 -right-2 w-4 h-4 bg-gold rounded-full" />
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

