import Link from 'next/link';
import { MapPin, Mail, Phone, Globe, Share2, Link2, Rss } from 'lucide-react';

const footerLinks = {
  explore: [
    { href: '/destinations', label: 'Destinations' },
    { href: '/culture', label: 'Culture & Heritage' },
    { href: '/culture/gifaataa', label: 'Gifaataa Festival' },
    { href: '/cuisine', label: 'Traditional Cuisine' },
  ],
  plan: [
    { href: '/plan-your-trip', label: 'Getting There' },
    { href: '/plan-your-trip', label: 'Accommodation' },
    { href: '/plan-your-trip', label: 'Travel Tips' },
    { href: '/contact', label: 'Contact Us' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-neutral-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <MapPin className="h-6 w-6 text-brand-gold" />
              <span className="text-xl font-bold">
                Visit<span className="text-brand-gold">Wolaita</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Discover the rich heritage, breathtaking landscapes, and vibrant culture of Wolaita,
              Ethiopia.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <a href="#" className="text-gray-400 hover:text-brand-gold transition-colors" aria-label="Facebook">
                <Globe className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-brand-gold transition-colors" aria-label="Twitter">
                <Share2 className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-brand-gold transition-colors" aria-label="Instagram">
                <Link2 className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-brand-gold transition-colors" aria-label="YouTube">
                <Rss className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-brand-gold mb-4">Explore</h3>
            <ul className="space-y-3">
              {footerLinks.explore.map((link) => (
                <li key={link.href + link.label}>
                  <Link href={link.href} className="text-gray-400 text-sm hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Plan */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-brand-gold mb-4">Plan Your Trip</h3>
            <ul className="space-y-3">
              {footerLinks.plan.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-gray-400 text-sm hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-brand-gold mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-gray-400 text-sm">
                <MapPin className="h-4 w-4 flex-shrink-0" />
                <span>Sodo Town, Wolaita Zone, Ethiopia</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400 text-sm">
                <Mail className="h-4 w-4 flex-shrink-0" />
                <a href="mailto:info@visitwolayita.com" className="hover:text-white transition-colors">
                  info@visitwolayita.com
                </a>
              </li>
              <li className="flex items-center gap-3 text-gray-400 text-sm">
                <Phone className="h-4 w-4 flex-shrink-0" />
                <a href="tel:+251911234567" className="hover:text-white transition-colors">
                  +251 911 234 567
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800 text-center text-gray-500 text-xs">
          &copy; {new Date().getFullYear()} VisitWolaita.com — Celebrating the Heritage of Wolaita, Ethiopia.
        </div>
      </div>
    </footer>
  );
}
