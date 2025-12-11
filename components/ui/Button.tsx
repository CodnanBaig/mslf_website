"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary";
  className?: string;
}

export default function Button({ 
  children, 
  href, 
  onClick, 
  variant = "primary",
  className = "" 
}: ButtonProps) {
  const baseClasses = "px-8 py-4 rounded-none font-heading font-semibold text-lg transition-all duration-300 inline-block relative overflow-hidden group";
  
  const variantClasses = variant === "primary"
    ? "bg-burgundy text-ivory border-2 border-gold hover:bg-gold hover:text-burgundy"
    : "bg-transparent text-burgundy border-2 border-burgundy hover:bg-burgundy hover:text-ivory";

  const combinedClasses = `${baseClasses} ${variantClasses} ${className}`;

  const content = (
    <>
      <span className="relative z-10">{children}</span>
      <motion.div
        className="absolute inset-0 bg-gold opacity-0 group-hover:opacity-20"
        initial={{ x: "-100%" }}
        whileHover={{ x: "100%" }}
        transition={{ duration: 0.6 }}
      />
    </>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        className={combinedClasses}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.98 }}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      onClick={onClick}
      className={combinedClasses}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
    >
      {content}
    </motion.button>
  );
}

