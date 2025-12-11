"use client";

import { motion } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";
import PatternOverlay from "@/components/ui/PatternOverlay";
import { festivalData } from "@/lib/data";
import Image from "next/image";
import { useState } from "react";

export default function ArchiveGrid() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="relative py-24 md:py-32 bg-gradient-to-b from-ivory via-cream to-warm-beige overflow-hidden">
      <PatternOverlay pattern="geometric" opacity={0.03} />

      <div className="container mx-auto px-6">
        <AnimatedSection className="text-center mb-16 md:mb-20">
          <h2 className="font-heading text-5xl md:text-6xl font-bold text-burgundy mb-6">
            Archive Gallery
          </h2>
          <p className="font-heading text-3xl md:text-4xl text-deep-maroon mb-4">
            روایتوں کی جھلک
          </p>
          <div className="w-32 h-1 bg-gold mx-auto mb-6" />
          <p className="font-body text-lg md:text-xl text-foreground/70 max-w-3xl mx-auto leading-relaxed">
            Posters and themes from 2010 to 2025—hover to reveal the stories.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 mb-16">
          {festivalData.archive.map((item, index) => (
            <AnimatedSection key={item.year} delay={0.05 * index}>
              <motion.div
                className="group relative aspect-[3/4] overflow-hidden cursor-pointer"
                onHoverStart={() => setHoveredIndex(index)}
                onHoverEnd={() => setHoveredIndex(null)}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <div className="absolute inset-0 border-4 border-gold bg-white p-2 shadow-lg group-hover:shadow-2xl transition-shadow duration-300">
                  <div className="relative w-full h-full overflow-hidden">
                    <Image
                      src={item.image}
                      alt={`MSLF ${item.year} - ${item.theme}`}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                      sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 25vw"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-burgundy via-burgundy/50 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-300" />

                    <div className="absolute top-2 left-2 bg-gold text-burgundy px-3 py-1 font-heading font-bold text-sm md:text-base">
                      {item.year}
                    </div>

                    <motion.div
                      className="absolute inset-x-0 bottom-0 p-3 md:p-4"
                      initial={{ y: 20, opacity: 0 }}
                      animate={hoveredIndex === index ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <p className="font-body text-xs md:text-sm text-ivory font-semibold line-clamp-2 leading-snug">
                        {item.theme}
                      </p>
                    </motion.div>

                    <motion.div
                      className="absolute inset-0 border-2 border-antique-gold"
                      initial={{ opacity: 0 }}
                      animate={hoveredIndex === index ? { opacity: 1 } : { opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>

                  <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-burgundy" />
                  <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-burgundy" />
                  <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-burgundy" />
                  <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-burgundy" />
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

