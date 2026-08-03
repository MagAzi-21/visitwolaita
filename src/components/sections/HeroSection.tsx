'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Search, ChevronDown } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative w-full min-h-[80vh] flex flex-col items-center justify-center text-center px-4 py-20 md:py-32 overflow-hidden bg-neutral-dark">
      {/* Background overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-red/20 via-transparent to-brand-green/20" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(17,24,39,0.7)_100%)]" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="relative z-10 max-w-4xl mx-auto flex flex-col items-center gap-6"
      >
        {/* Badge */}
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-gold/10 text-brand-gold border border-brand-gold/20 text-sm font-medium">
          <span className="w-2 h-2 rounded-full bg-brand-gold animate-pulse" />
          UNESCO Gifaataa Heritage
        </span>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white text-balance">
          Discover the Soul of{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold to-brand-red">
            Wolaita
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-gray-300 max-w-2xl text-balance leading-relaxed">
          Explore ancient festivals, breathtaking mountains, cascading waterfalls, and a culinary
          tradition unlike anywhere else on Earth.
        </p>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
          <Link
            href="/destinations"
            className="px-8 py-3.5 rounded-xl bg-brand-red text-white font-medium hover:bg-red-700 transition-colors flex items-center gap-2"
          >
            <Search className="h-4 w-4" />
            Explore Destinations
          </Link>
          <Link
            href="/culture/gifaataa"
            className="px-8 py-3.5 rounded-xl bg-white/10 text-white font-medium hover:bg-white/20 transition-colors border border-white/10"
          >
            Gifaataa Festival
          </Link>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <ChevronDown className="h-6 w-6 text-gray-400 animate-bounce" />
      </motion.div>
    </section>
  );
}
