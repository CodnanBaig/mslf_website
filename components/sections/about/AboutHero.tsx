"use client";

import { motion } from "framer-motion";
import PatternOverlay from "@/components/ui/PatternOverlay";
import MughalBorder from "@/components/ui/MughalBorder";
import Image from "next/image";

export default function AboutHero() {
  return (
    <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-warm-beige via-cream to-ivory pt-24">
      {/* Background Pattern */}
      <PatternOverlay pattern="paisley" opacity={0.03} />
      
      {/* Parallax Background Image */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1548013146-72479768bada?w=1920&h=1080&fit=crop')",
            filter: "sepia(0.3) brightness(0.7)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-burgundy/20 via-transparent to-warm-beige/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative max-w-4xl mx-auto text-center"
        >
          {/* Logo */}
          <div className="mb-8 flex justify-center">
            <Image
              src="/MSLF-Logo-1.png"
              alt="Mahindra Sanatkada Lucknow Festival logo"
              width={240}
              height={200}
              className="w-48 md:w-56 mix-blend-multiply drop-shadow-lg select-none pointer-events-none"
              priority
            />
          </div>

          {/* Ornate Frame */}
          <div className="relative border-4 border-gold bg-ivory/95 backdrop-blur-sm p-12 md:p-16 shadow-2xl">
            <MughalBorder />
            
            {/* Title */}
            <motion.h1
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-heading text-5xl md:text-7xl font-black text-burgundy mb-4 leading-tight"
            >
              About MSLF
            </motion.h1>
            
            <div className="w-32 h-1 bg-gold mx-auto mb-6" />
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="font-heading text-3xl md:text-4xl text-deep-maroon mb-4 font-semibold"
            >
              مہندرہ سنتکدا لکھنؤ فیسٹیول
            </motion.p>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="font-body text-xl md:text-2xl text-foreground/80 leading-relaxed max-w-3xl mx-auto"
            >
              Celebrating Lucknowi Heritage Since 2010
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

