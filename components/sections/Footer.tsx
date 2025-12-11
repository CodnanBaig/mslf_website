"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import PatternOverlay from "@/components/ui/PatternOverlay";
import { festivalData } from "@/lib/data";
import { FaFacebook, FaInstagram, FaYoutube, FaWhatsapp } from "react-icons/fa";

export default function Footer() {
  const socialLinks = [
    { icon: FaFacebook, url: festivalData.social.facebook, label: "Facebook" },
    { icon: FaInstagram, url: festivalData.social.instagram, label: "Instagram" },
    { icon: FaYoutube, url: festivalData.social.youtube, label: "YouTube" },
    { icon: FaWhatsapp, url: festivalData.social.whatsapp, label: "WhatsApp" },
  ];

  return (
    <footer className="relative bg-gradient-to-b from-deep-maroon to-burgundy text-ivory overflow-hidden">
      {/* Decorative Top Border */}
      <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-gold via-antique-gold to-gold" />
      
      {/* Background Pattern */}
      <PatternOverlay pattern="geometric" opacity={0.08} className="text-gold" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Main Footer Content */}
        <div className="py-16 grid md:grid-cols-3 gap-12">
          {/* About Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="relative h-12 w-12">
                <Image
                  src="/MSLF-Logo-1.png"
                  alt="MSLF logo"
                  fill
                  sizes="48px"
                  className="object-contain mix-blend-multiply drop-shadow"
                  priority
                />
              </div>
              <h3 className="font-heading text-3xl font-bold text-gold">
                MSLF
              </h3>
            </div>
            <div className="w-16 h-1 bg-gold mb-4" />
            <p className="font-body text-base text-ivory/80 leading-relaxed mb-6">
              Mahindra Sanatkada Lucknow Festival celebrates the rich cultural heritage of Awadh through art, music, dance, and culinary traditions.
            </p>
            <div className="space-y-2 text-sm text-ivory/70">
              <p className="font-body">
                <span className="text-gold font-semibold">Organized by:</span> {festivalData.about.organizer}
              </p>
              <p className="font-body">
                <span className="text-gold font-semibold">Supported by:</span> {festivalData.about.supporter}
              </p>
            </div>
          </motion.div>

          {/* Quick Links Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="font-heading text-2xl font-bold mb-4 text-gold">
              Quick Links
            </h3>
            <div className="w-16 h-1 bg-gold mb-4" />
            <ul className="space-y-3">
              {[
                { label: "Home", href: "/" },
                { label: "About MSLF", href: "/about" },
                { label: "Heritage", href: "/heritage" },
                { label: "Festival Archive", href: "/archive" },
                { label: "Get Passes", href: "/passes" },
                { label: "Contact Us", href: "#contact" },
                { label: "Terms & Conditions", href: "#terms" },
              ].map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="font-body text-base text-ivory/80 hover:text-gold transition-colors duration-300 inline-flex items-center gap-2 group"
                  >
                    <span className="w-2 h-2 bg-gold rounded-full group-hover:w-4 transition-all duration-300" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Connect Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3 className="font-heading text-2xl font-bold mb-4 text-gold">
              Connect With Us
            </h3>
            <div className="w-16 h-1 bg-gold mb-4" />
            <p className="font-body text-base text-ivory/80 mb-6">
              Follow us on social media for updates, behind-the-scenes content, and more.
            </p>
            
            {/* Social Icons */}
            <div className="flex gap-4 mb-8">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-12 h-12 bg-ivory/10 border-2 border-gold/50 hover:border-gold rounded-none flex items-center justify-center text-gold hover:bg-gold hover:text-burgundy transition-all duration-300"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <social.icon className="w-6 h-6" />
                </motion.a>
              ))}
            </div>

            {/* Newsletter */}
            <div className="border-t border-gold/30 pt-6">
              <p className="font-body text-sm text-ivory/70 mb-3">
                Stay updated with MSLF news
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-4 py-2 bg-ivory/10 border border-gold/30 text-ivory placeholder:text-ivory/50 focus:outline-none focus:border-gold transition-colors duration-300 font-body"
                />
                <button className="px-6 py-2 bg-gold text-burgundy font-heading font-semibold hover:bg-antique-gold transition-colors duration-300">
                  Subscribe
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          className="border-t border-gold/30 py-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <p className="font-body text-sm text-ivory/70 text-center md:text-left">
              © {new Date().getFullYear()} Sanatkada Trust, Lucknow. All rights reserved.
            </p>

            {/* Tagline */}
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-gold rounded-full" />
              <p className="font-heading text-sm text-gold font-semibold">
                Celebrating Tehzeeb-e-Lucknow Since 2010
              </p>
              <div className="w-2 h-2 bg-gold rounded-full" />
            </div>

            {/* Credits */}
            <p className="font-body text-xs text-ivory/50 text-center md:text-right">
              Crafted with heritage & culture
            </p>
          </div>
        </motion.div>
      </div>

      {/* Decorative Bottom Elements */}
      <div className="absolute bottom-0 left-0 w-32 h-32 opacity-10">
        <svg viewBox="0 0 100 100" className="w-full h-full text-gold">
          <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="2" />
          <circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" strokeWidth="1" />
          <circle cx="50" cy="50" r="20" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
      </div>
      <div className="absolute bottom-0 right-0 w-40 h-40 opacity-10">
        <svg viewBox="0 0 100 100" className="w-full h-full text-gold">
          <path d="M0,50 Q25,25 50,50 T100,50" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M0,60 Q25,35 50,60 T100,60" fill="none" stroke="currentColor" strokeWidth="1" />
          <path d="M0,70 Q25,45 50,70 T100,70" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
      </div>
    </footer>
  );
}

