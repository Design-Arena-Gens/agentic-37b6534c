'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden" aria-label="Hero section">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal-dark/70 via-charcoal-dark/50 to-charcoal-dark z-10" />
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-40"
          aria-hidden="true"
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-ancient-ruins-in-the-desert-4364-large.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl sm:text-6xl lg:text-7xl font-serif font-bold text-cream mb-6 leading-tight"
        >
          Uncover the Genius of{' '}
          <span className="text-bronze-light">Ancient Innovation</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl sm:text-2xl text-cream/90 mb-12 max-w-3xl mx-auto leading-relaxed"
        >
          Journey through millennia of human ingenuity. Experience artifacts that changed the course of history and shaped our modern world.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Link
            href="/exhibits"
            className="px-8 py-4 bg-bronze hover:bg-bronze-light text-charcoal-dark font-bold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-bronze/50"
          >
            Explore Exhibits
          </Link>
          <Link
            href="/visit"
            className="px-8 py-4 bg-transparent border-2 border-bronze hover:bg-bronze hover:text-charcoal-dark text-bronze font-bold rounded-lg transition-all duration-300 transform hover:scale-105"
          >
            Plan Your Visit
          </Link>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown size={32} className="text-bronze" aria-hidden="true" />
        </motion.div>
      </motion.div>
    </section>
  );
}
