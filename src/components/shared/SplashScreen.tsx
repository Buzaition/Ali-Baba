"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

export default function SplashScreen() {
  const [isVisible, setIsVisible] = useState(true);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    // Prevent scrolling while splash screen is active
    document.body.style.overflow = "hidden";
    
    const timer = setTimeout(() => {
      setIsVisible(false);
      document.body.style.overflow = "";
    }, 2500);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, []);

  if (!isMounted) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
          className="fixed inset-0 z-[100] bg-[var(--color-brand-ivory)] flex items-center justify-center"
        >
          <div className="relative flex items-center justify-center w-32 h-32 md:w-40 md:h-40">
            {/* Outer Circular Ring (Primary Color / Teal) */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
              className="absolute inset-0 rounded-full border-4 border-transparent border-t-[#084A58] border-r-[#084A58] border-b-transparent border-l-transparent opacity-80"
            />
            
            {/* Inner Circular Ring (Green Color) */}
            <motion.div 
              animate={{ rotate: -360 }}
              transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
              className="absolute inset-2 md:inset-3 rounded-full border-4 border-transparent border-b-[#69ca62] border-l-[#69ca62] opacity-80"
            />

            {/* Central Logo */}
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative z-10 w-20 h-20 md:w-24 md:h-24"
            >
              <Image
                src="/assets/logo/logo-ali-baba.png"
                alt="Ali Baba Pastry"
                fill
                className="object-contain rounded-full"
                priority
              />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
