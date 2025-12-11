"use client";

import AnimatedSection from "@/components/ui/AnimatedSection";
import MughalBorder from "@/components/ui/MughalBorder";
import Image from "next/image";

export default function HeritageExperience() {
  return (
    <section className="relative py-24 md:py-32 bg-gradient-to-b from-ivory to-warm-beige overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-transparent via-gold to-transparent" />

      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          <AnimatedSection direction="left" delay={0.2}>
            <div className="space-y-6">
              <div>
                <h2 className="font-heading text-4xl md:text-5xl font-bold text-burgundy mb-4">
                  An Immersive Cultural Experience
                </h2>
                <div className="w-24 h-1 bg-gold mb-6" />
              </div>

              <p className="font-body text-lg md:text-xl text-foreground/80 leading-relaxed">
                From dawn ragas to evening kathak, from chikankari workshops to the aroma of kebabs, the festival immerses
                visitors in the living traditions of Lucknow. Each space is curated to echo the tehzeeb, nafasat, and
                andaaz that define the city.
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { title: "Music Baithaks", desc: "Classical, Sufi, folk, and contemporary Awadhi sounds" },
                  { title: "Dance Mehfils", desc: "Kathak duets, group choreographies, and intimate performances" },
                  { title: "Bawarchi Tola", desc: "Slow-cooked dum pukht, kebabs, sheermal, and festive sweets" },
                  { title: "Karigar Haat", desc: "Chikankari, zardozi, ittar, and hand-crafted keepsakes" },
                ].map((item, idx) => (
                  <div key={idx} className="bg-white/90 border-2 border-gold/40 p-4 shadow-sm">
                    <h3 className="font-heading text-lg font-bold text-burgundy mb-1">{item.title}</h3>
                    <p className="font-body text-sm text-foreground/70">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection direction="right" delay={0.4}>
            <div className="relative border-4 border-gold bg-white p-4 shadow-2xl">
              <MughalBorder />
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=900&h=1200&fit=crop"
                  alt="Culinary heritage at MSLF"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-burgundy/30 to-transparent" />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-burgundy text-ivory px-6 py-3 border-2 border-gold shadow-lg">
                <p className="font-heading text-sm md:text-base font-semibold">Taste • Sound • Craft</p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-transparent via-gold to-transparent" />
    </section>
  );
}

