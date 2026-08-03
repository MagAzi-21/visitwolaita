import Link from 'next/link';
import { Award, ArrowRight } from 'lucide-react';

export default function GifaataaBanner() {
  return (
    <section className="py-20 md:py-28 bg-neutral-dark relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-brand-gold/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-red/5 rounded-full translate-x-1/3 translate-y-1/3" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Content */}
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-gold/10 text-brand-gold border border-brand-gold/20 text-sm font-medium mb-6">
              <Award className="h-4 w-4" />
              UNESCO Recognized
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4">
              Gifaataa Festival
            </h2>
            <p className="text-lg text-gray-300 leading-relaxed mb-8 max-w-xl">
              Experience the UNESCO-inscribed Gifaataa festival — a celebration of Wolaita identity
              through music, dance, and ancient rituals that have endured for centuries.
            </p>
            <Link
              href="/culture/gifaataa"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-brand-gold text-neutral-dark font-semibold hover:bg-yellow-400 transition-colors"
            >
              Discover Gifaataa
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Visual */}
          <div className="flex-1 w-full max-w-lg">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br from-brand-gold/20 to-brand-red/20 border border-white/10 flex items-center justify-center">
              <div className="text-center">
                <Award className="h-16 w-16 text-brand-gold mx-auto mb-4" />
                <p className="text-white/60 text-sm">Gifaataa Cultural Festival</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
