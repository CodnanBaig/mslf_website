"use client";

import AnimatedSection from "@/components/ui/AnimatedSection";
import PatternOverlay from "@/components/ui/PatternOverlay";
import Image from "next/image";

export default function AboutMahindra() {
  return (
    <section className="relative py-24 md:py-32 bg-gradient-to-b from-warm-beige via-cream to-ivory overflow-hidden">
      {/* Background Pattern */}
      <PatternOverlay pattern="geometric" opacity={0.03} />
      
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          {/* Section Header */}
          <AnimatedSection className="text-center mb-16">
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-burgundy mb-4">
              About Mahindra Group
            </h2>
            <div className="w-32 h-1 bg-gold mx-auto mb-6" />
            <p className="font-body text-lg md:text-xl text-foreground/70 max-w-3xl mx-auto">
              Our Partner in Preserving Cultural Heritage
            </p>
          </AnimatedSection>

          {/* Content Grid */}
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            {/* Image */}
            <AnimatedSection direction="left" delay={0.2}>
              <div className="relative aspect-[4/3] overflow-hidden border-4 border-gold shadow-xl">
                <Image
                  src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&h=600&fit=crop"
                  alt="Mahindra Group"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-burgundy/30 to-transparent" />
              </div>
            </AnimatedSection>

            {/* Text Content */}
            <AnimatedSection direction="right" delay={0.4}>
              <div className="space-y-6">
                <div className="bg-white border-4 border-gold p-8 shadow-lg">
                  <p className="font-body text-lg md:text-xl text-foreground/80 leading-relaxed mb-4">
                    Founded in 1945, the Mahindra Group is one of the largest and most admired multinational federation of companies with <strong className="text-burgundy font-semibold">260,000 employees</strong> in over <strong className="text-burgundy font-semibold">100 countries</strong>.
                  </p>
                  
                  <p className="font-body text-lg md:text-xl text-foreground/80 leading-relaxed mb-4">
                    The Mahindra Group enjoys a leadership position in farm equipment, utility vehicles, information technology, and financial services in India. It is one of the world&apos;s largest tractor companies by volume and has a strong presence in renewable energy, agriculture, logistics, hospitality, and real estate.
                  </p>
                  
                  <p className="font-body text-lg md:text-xl text-foreground/80 leading-relaxed">
                    Over the years, through its products and services, a deep sense of corporate responsibility and programmes in cultural outreach, the Mahindra Group has enabled positive change in individuals and communities.
                  </p>
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* Key Points */}
          <AnimatedSection delay={0.6}>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: "ESG Leadership",
                  description: "Clear focus on leading ESG globally, enabling rural prosperity and enhancing urban living",
                  icon: "🌱",
                },
                {
                  title: "Cultural Outreach",
                  description: "Deep commitment to preserving and promoting cultural heritage through various initiatives",
                  icon: "🎭",
                },
                {
                  title: "Community Impact",
                  description: "Driving positive change in the lives of communities and stakeholders across the globe",
                  icon: "🤝",
                },
              ].map((point, index) => (
                <div
                  key={index}
                  className="bg-white border-2 border-gold/50 p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 text-center"
                >
                  <div className="text-5xl mb-4">{point.icon}</div>
                  <h3 className="font-heading text-xl font-bold text-burgundy mb-3">
                    {point.title}
                  </h3>
                  <div className="w-16 h-1 bg-gold mx-auto mb-4" />
                  <p className="font-body text-base text-foreground/70 leading-relaxed">
                    {point.description}
                  </p>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}

