'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, MapPin } from 'lucide-react';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/destinations', label: 'Destinations' },
  { href: '/culture', label: 'Culture' },
  { href: '/cuisine', label: 'Cuisine' },
  { href: '/plan-your-trip', label: 'Plan Your Trip' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 h-20 w-full backdrop-blur-md bg-white/80 border-b border-gray-100">
      <div className="flex row items-center justify-between h-full max-w-7xl mx-auto px-6 md:px-12">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 flex-shrink-0">
          <MapPin className="h-6 w-6 text-brand-red" />
          <span className="text-xl font-bold text-neutral-dark">
            Visit<span className="text-brand-red">Wolaita</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex flex-row items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-gray-600 hover:text-brand-red transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <Link
          href="/plan-your-trip"
          className="hidden md:inline-flex px-5 py-2.5 rounded-xl bg-brand-red text-white text-sm font-medium hover:bg-red-700 transition-colors"
        >
          Plan Your Visit
        </Link>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 text-gray-700"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      <div
        className={cn(
          'md:hidden overflow-hidden transition-all duration-300 bg-white border-b border-gray-100',
          mobileOpen ? 'max-h-96' : 'max-h-0'
        )}
      >
        <nav className="flex flex-col px-6 py-4 gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="text-sm font-medium text-gray-600 hover:text-brand-red transition-colors py-2"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/plan-your-trip"
            onClick={() => setMobileOpen(false)}
            className="mt-2 px-5 py-2.5 rounded-xl bg-brand-red text-white text-sm font-medium text-center hover:bg-red-700 transition-colors"
          >
            Plan Your Visit
          </Link>
        </nav>
      </div>
    </header>
  );
}
