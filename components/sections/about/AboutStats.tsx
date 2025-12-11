"use client";

import { motion } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";
import PatternOverlay from "@/components/ui/PatternOverlay";

export default function AboutStats() {
  const stats = [
    { number: "16+", label: "Years of Celebration", sublabel: "Since 2010" },
    { number: "1000+", label: "Artists Featured", sublabel: "Across all editions" },
    { number: "50K+", label: "Annual Visitors", sublabel: "Festival attendees" },
    { number: "100+", label: "Events & Performances", sublabel: "Each year" },
    { number: "15+", label: "Cultural Disciplines", sublabel: "Music, dance, food, crafts" },
    { number: "200+", label: "Workshops Conducted", sublabel: "Educational programs" },
  ];

  return (
    <section className="relative py-24 md:py-32 bg-gradient-to-b from-cream via-burgundy to-deep-maroon overflow-hidden">
      {/* Background Pattern */}
      <PatternOverlay pattern="geometric" opacity={0.1} className="text-gold" />
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <AnimatedSection className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-ivory mb-4">
            MSLF by the Numbers
          </h2>
          <div className="w-32 h-1 bg-gold mx-auto mb-6" />
          <p className="font-body text-lg md:text-xl text-ivory/80 max-w-3xl mx-auto">
            A testament to our commitment to preserving and celebrating Lucknowi heritage
          </p>
        </AnimatedSection>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
          {stats.map((stat, index) => (
            <AnimatedSection key={index} delay={0.1 * index}>
              <motion.div
                className="bg-white/95 border-4 border-gold p-6 md:p-8 text-center shadow-xl hover:shadow-2xl transition-all duration-300"
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 * index }}
                  className="font-heading text-4xl md:text-5xl font-black text-burgundy mb-2"
                >
                  {stat.number}
                </motion.div>
                
                <div className="w-12 h-1 bg-gold mx-auto mb-3" />
                
                <h3 className="font-heading text-lg md:text-xl font-bold text-burgundy mb-1">
                  {stat.label}
                </h3>
                
                <p className="font-body text-sm text-foreground/60">
                  {stat.sublabel}
                </p>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>

        {/* Bottom CTA */}
        <AnimatedSection className="text-center mt-16" delay={0.8}>
          <div className="inline-block bg-gold text-burgundy px-8 py-4 border-2 border-ivory shadow-xl">
            <p className="font-heading text-xl md:text-2xl font-bold">
              Join Us in Celebrating Lucknowi Heritage
            </p>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

