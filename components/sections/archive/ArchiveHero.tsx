"use client";

import { motion } from "framer-motion";
import PatternOverlay from "@/components/ui/PatternOverlay";
import MughalBorder from "@/components/ui/MughalBorder";
import Image from "next/image";

export default function ArchiveHero() {
  return (
    <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-cream via-ivory to-warm-beige pt-24">
      <PatternOverlay pattern="paisley" opacity={0.04} />

      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-35"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1920&h=1080&fit=crop')",
            filter: "sepia(0.25) brightness(0.8)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-burgundy/25 via-transparent to-warm-beige/60" />
      </div>

      <div className="relative z-10 container mx-auto px-6 py-16 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative max-w-5xl mx-auto text-center"
        >
          <div className="flex justify-center mb-8">
            <Image
              src="/MSLF-Logo-1.png"
              alt="MSLF logo"
              width={200}
              height={180}
              className="w-40 md:w-48 mix-blend-multiply drop-shadow"
              priority
            />
          </div>

          <div className="relative border-4 border-gold bg-ivory/95 backdrop-blur-sm p-12 md:p-16 shadow-2xl">
            <MughalBorder />
            <motion.h1
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-heading text-5xl md:text-7xl font-black text-burgundy mb-4 leading-tight"
            >
              Festival Archive
            </motion.h1>

            <div className="w-32 h-1 bg-gold mx-auto mb-6" />

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="font-heading text-3xl md:text-4xl text-deep-maroon mb-4 font-semibold"
            >
              ہماری تہذیبی داستان
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="font-body text-xl md:text-2xl text-foreground/80 leading-relaxed max-w-3xl mx-auto"
            >
              Journey through 16 years of themes celebrating Lucknowi culture—music, dance, food, crafts, and stories.
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

