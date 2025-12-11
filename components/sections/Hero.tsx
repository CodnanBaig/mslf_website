"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import MughalBorder from "@/components/ui/MughalBorder";
import PatternOverlay from "@/components/ui/PatternOverlay";
import Button from "@/components/ui/Button";
import { festivalData } from "@/lib/data";
import { useRef } from "react";

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.8, 0.3]);

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-warm-beige via-cream to-ivory">
      {/* Background Pattern */}
      <PatternOverlay pattern="paisley" opacity={0.03} />
      
      {/* Parallax Background Image */}
      <motion.div 
        className="absolute inset-0 z-0"
        style={{ y, opacity }}
      >
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1548013146-72479768bada?w=1920&h=1080&fit=crop')",
            filter: "sepia(0.3) brightness(0.8)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-burgundy/30 via-transparent to-warm-beige/50" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 py-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative max-w-5xl mx-auto text-center"
        >
          {/* Ornate Frame */}
          <div className="relative border-4 border-gold bg-ivory/95 backdrop-blur-sm p-12 md:p-20 shadow-2xl">
            <MughalBorder />
            
            {/* Festival Logo/Title */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-black text-burgundy mb-4 leading-tight">
                MSLF {festivalData.current.year}
              </h1>
              <div className="w-32 h-1 bg-gold mx-auto mb-6" />
            </motion.div>

            {/* Theme in Urdu */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="mb-4"
            >
              <p className="font-heading text-3xl md:text-5xl text-deep-maroon mb-2 font-semibold">
                {festivalData.current.themeUrdu}
              </p>
            </motion.div>

            {/* Theme in English */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1 }}
            >
              <h2 className="font-heading text-4xl md:text-6xl text-burgundy font-bold mb-6 text-shadow-gold">
                {festivalData.current.theme}
              </h2>
            </motion.div>

            {/* Date */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.2 }}
              className="font-body text-xl md:text-2xl text-foreground/80 mb-8 italic"
            >
              {festivalData.current.dates}
            </motion.p>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.4 }}
              className="font-body text-lg md:text-xl text-foreground/70 max-w-2xl mx-auto mb-10 leading-relaxed"
            >
              {festivalData.current.description}
            </motion.p>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.6 }}
            >
              <Button href="#passes" variant="primary">
                Get Passes for MSLF {festivalData.current.year}
              </Button>
            </motion.div>

            {/* Decorative Elements */}
            <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-16 h-16">
              <svg viewBox="0 0 100 100" className="w-full h-full text-gold">
                <circle cx="50" cy="50" r="40" fill="currentColor" opacity="0.8" />
                <circle cx="50" cy="50" r="30" fill="currentColor" />
                <path d="M50,20 L55,40 L50,35 L45,40 Z" fill="currentColor" className="text-burgundy" />
                <path d="M50,80 L55,60 L50,65 L45,60 Z" fill="currentColor" className="text-burgundy" />
                <path d="M20,50 L40,55 L35,50 L40,45 Z" fill="currentColor" className="text-burgundy" />
                <path d="M80,50 L60,55 L65,50 L60,45 Z" fill="currentColor" className="text-burgundy" />
              </svg>
            </div>
          </div>

          {/* Subtitle Banner */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.8 }}
            className="mt-8"
          >
            <div className="inline-block bg-burgundy text-ivory px-8 py-4 border-2 border-gold shadow-lg">
              <p className="font-heading text-lg md:text-xl font-semibold">
                Celebrating Lucknowi Heritage Since 2010
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 1,
          delay: 2,
          repeat: Infinity,
          repeatType: "reverse",
          repeatDelay: 0.5,
        }}
      >
        <div className="flex flex-col items-center gap-2 text-burgundy">
          <p className="font-body text-sm uppercase tracking-wider">Scroll to Explore</p>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </motion.div>
    </section>
  );
}

