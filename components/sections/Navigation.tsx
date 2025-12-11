"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useState, useEffect } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const { scrollY } = useScroll();

  const backgroundColor = useTransform(
    scrollY,
    [0, 100],
    ["rgba(255, 255, 240, 0)", "rgba(128, 0, 32, 0.98)"]
  );

  const textColor = useTransform(
    scrollY,
    [0, 100],
    ["rgb(128, 0, 32)", "rgb(255, 255, 240)"]
  );

  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Heritage", href: "/heritage" },
    { label: "Archive", href: "/archive" },
    { label: "Get Passes", href: "/passes" },
  ];

  const isActivePath = (href: string) => {
    const baseHref = href.split("#")[0];
    if (baseHref === "/") return pathname === "/";
    if (!baseHref) return false;
    return pathname?.startsWith(baseHref);
  };

  return (
    <motion.nav
      style={{ backgroundColor }}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative h-10 w-10 md:h-12 md:w-12">
              <Image
                src="/MSLF-Logo-1.png"
                alt="MSLF logo"
                fill
                sizes="48px"
                className="object-contain drop-shadow"
                priority
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  href={link.href}
                  className={`font-body text-base font-semibold transition-colors duration-300 ${
                    isScrolled ? "text-ivory hover:text-gold" : "text-burgundy hover:text-gold"
                  } ${isActivePath(link.href) ? "text-gold border-b-2 border-gold" : ""}`}
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                href="/#passes"
                className={`px-6 py-2 font-heading font-semibold transition-all duration-300 ${
                  isScrolled
                    ? "bg-gold text-burgundy hover:bg-antique-gold"
                    : "bg-burgundy text-ivory border-2 border-gold hover:bg-gold hover:text-burgundy"
                }`}
              >
                Book Now
              </Link>
            </motion.div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`md:hidden p-2 transition-colors duration-300 ${
              isScrolled ? "text-ivory" : "text-burgundy"
            }`}
            aria-label="Toggle menu"
          >
            {isOpen ? <FaTimes className="w-6 h-6" /> : <FaBars className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <motion.div
          initial={false}
          animate={isOpen ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="md:hidden overflow-hidden"
        >
          <div className="pt-4 pb-2 space-y-3">
            {navLinks.map((link, index) => (
              <Link
                key={index}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`block py-2 font-body text-base font-semibold transition-colors duration-300 ${
                  isScrolled ? "text-ivory hover:text-gold" : "text-burgundy hover:text-gold"
                } ${isActivePath(link.href) ? "text-gold" : ""}`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/#passes"
              onClick={() => setIsOpen(false)}
              className={`block py-3 px-6 text-center font-heading font-semibold transition-all duration-300 ${
                isScrolled
                  ? "bg-gold text-burgundy"
                  : "bg-burgundy text-ivory border-2 border-gold"
              }`}
            >
              Book Now
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Border at bottom when scrolled */}
      {isScrolled && (
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          className="h-1 bg-gradient-to-r from-transparent via-gold to-transparent"
        />
      )}
    </motion.nav>
  );
}

