"use client";

import { motion } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";
import PatternOverlay from "@/components/ui/PatternOverlay";
import { festivalData } from "@/lib/data";
import Image from "next/image";
import { useState } from "react";

export default function Archive() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="archive" className="relative py-24 md:py-32 bg-gradient-to-b from-cream via-ivory to-warm-beige overflow-hidden">
      {/* Background Pattern */}
      <PatternOverlay pattern="geometric" opacity={0.03} />
      
      <div className="container mx-auto px-6">
        {/* Section Title */}
        <AnimatedSection className="text-center mb-16 md:mb-20">
          <h2 className="font-heading text-5xl md:text-7xl font-bold text-burgundy mb-6">
            Festival Archive
          </h2>
          <p className="font-heading text-3xl md:text-4xl text-deep-maroon mb-4">
            تہذیب کی داستان
          </p>
          <div className="w-32 h-1 bg-gold mx-auto mb-6" />
          <p className="font-body text-lg md:text-xl text-foreground/70 max-w-3xl mx-auto leading-relaxed">
            A journey through 16 years of celebrating Lucknowi heritage
          </p>
        </AnimatedSection>

        {/* Archive Grid */}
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
                {/* Frame */}
                <div className="absolute inset-0 border-4 border-gold bg-white p-2 shadow-lg group-hover:shadow-2xl transition-shadow duration-300">
                  {/* Inner Image */}
                  <div className="relative w-full h-full overflow-hidden">
                    <Image
                      src={item.image}
                      alt={`MSLF ${item.year} - ${item.theme}`}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                      sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 25vw"
                    />
                    
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-burgundy via-burgundy/50 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-300" />
                    
                    {/* Year Badge */}
                    <div className="absolute top-2 left-2 bg-gold text-burgundy px-3 py-1 font-heading font-bold text-sm md:text-base">
                      {item.year}
                    </div>

                    {/* Theme Text */}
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

                    {/* Hover Border Effect */}
                    <motion.div
                      className="absolute inset-0 border-2 border-antique-gold"
                      initial={{ opacity: 0 }}
                      animate={hoveredIndex === index ? { opacity: 1 } : { opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>

                  {/* Decorative Corners */}
                  <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-burgundy" />
                  <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-burgundy" />
                  <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-burgundy" />
                  <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-burgundy" />
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>

        {/* Stats Section */}
        <AnimatedSection delay={0.5}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 max-w-5xl mx-auto">
            {[
              { number: "16+", label: "Years of Heritage" },
              { number: "1000+", label: "Artists Featured" },
              { number: "50K+", label: "Visitors Annually" },
              { number: "100+", label: "Events & Performances" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                className="text-center border-2 border-gold bg-white p-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
                whileHover={{ y: -5 }}
              >
                <p className="font-heading text-4xl md:text-5xl font-bold text-burgundy mb-2">
                  {stat.number}
                </p>
                <p className="font-body text-sm md:text-base text-foreground/70">
                  {stat.label}
                </p>
                <div className="w-12 h-1 bg-gold mx-auto mt-3" />
              </motion.div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

