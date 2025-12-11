"use client";

import { motion } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";
import Button from "@/components/ui/Button";
import MughalBorder from "@/components/ui/MughalBorder";
import PatternOverlay from "@/components/ui/PatternOverlay";
import { festivalData } from "@/lib/data";

export default function CTABanner() {
  return (
    <section id="passes" className="relative py-24 md:py-32 bg-gradient-to-br from-burgundy via-deep-maroon to-burgundy overflow-hidden">
      {/* Background Pattern */}
      <PatternOverlay pattern="paisley" opacity={0.1} className="text-gold" />
      
      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 w-32 h-32 border-2 border-gold/20 rounded-full" />
      <div className="absolute bottom-10 right-10 w-40 h-40 border-2 border-gold/20 rounded-full" />
      <div className="absolute top-1/2 left-1/4 w-24 h-24 border-2 border-antique-gold/10" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Main Title */}
        <AnimatedSection className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-6xl font-bold text-ivory mb-4">
            Join Us at MSLF {festivalData.current.year}
          </h2>
          <div className="w-32 h-1 bg-gold mx-auto mb-6" />
          <p className="font-body text-xl md:text-2xl text-ivory/90 max-w-3xl mx-auto leading-relaxed">
            Be part of Lucknow&apos;s grandest cultural celebration
          </p>
        </AnimatedSection>

        {/* CTA Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {festivalData.ctas.map((cta, index) => (
            <AnimatedSection key={index} delay={0.2 * index}>
              <motion.div
                className={`relative bg-ivory border-4 ${cta.primary ? 'border-gold' : 'border-antique-gold'} p-8 shadow-2xl hover:shadow-3xl transition-all duration-300 group ${cta.primary ? 'md:-mt-8' : ''}`}
                whileHover={{ y: -10, scale: 1.02 }}
              >
                {/* Mughal Corners for Primary CTA */}
                {cta.primary && <MughalBorder className="text-gold" />}

                {/* Badge for Primary */}
                {cta.primary && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gold text-burgundy px-6 py-2 font-heading font-bold text-sm uppercase shadow-lg">
                    Popular
                  </div>
                )}

                {/* Icon/Decoration */}
                <div className="mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-burgundy to-deep-maroon rounded-full flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-8 h-8 text-gold" fill="currentColor" viewBox="0 0 20 20">
                      {cta.primary ? (
                        <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" />
                      ) : (
                        <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" />
                      )}
                    </svg>
                  </div>
                </div>

                {/* Content */}
                <div className="text-center mb-6">
                  <h3 className="font-heading text-2xl md:text-3xl font-bold text-burgundy mb-3 leading-tight">
                    {cta.title}
                  </h3>
                  <div className="w-16 h-1 bg-gold mx-auto mb-4" />
                  <p className="font-body text-base md:text-lg text-foreground/70">
                    {cta.description}
                  </p>
                </div>

                {/* Button */}
                <div className="text-center">
                  <Button 
                    href={cta.link} 
                    variant={cta.primary ? "primary" : "secondary"}
                    className="w-full"
                  >
                    {cta.primary ? "Book Now" : "Learn More"}
                  </Button>
                </div>

                {/* Hover Effect Border */}
                <motion.div
                  className="absolute inset-0 border-4 border-gold opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  initial={{ scale: 0.95 }}
                  whileHover={{ scale: 1 }}
                />
              </motion.div>
            </AnimatedSection>
          ))}
        </div>

        {/* Bottom Text */}
        <AnimatedSection className="text-center mt-16" delay={0.8}>
          <div className="inline-block bg-gold text-burgundy px-8 py-4 border-2 border-ivory shadow-xl">
            <p className="font-body text-lg md:text-xl font-semibold">
              Limited Passes Available • Book Early to Secure Your Spot
            </p>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

