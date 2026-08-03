import { Metadata } from 'next';
import Link from 'next/link';
import { Award, ArrowRight } from 'lucide-react';
import SectionHeader from '@/components/common/SectionHeader';
import { cultureFacts, monarchyEras } from '@/data/culture';

export const metadata: Metadata = {
  title: 'Culture & Heritage — Visit Wolaita',
  description:
    'Explore the rich cultural heritage of Wolaita — the Kawo monarchy, traditional music, dance, and the UNESCO Gifaataa festival.',
};

export default function CulturePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative w-full py-20 md:py-28 bg-neutral-dark overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-gold/10 to-brand-red/10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white mb-4">
            Culture & Heritage
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Discover the living traditions of the Wolaita people — from the ancient Kawo monarchy
            to the world-renowned Gifaataa festival.
          </p>
        </div>
      </section>

      {/* Gifaataa Spotlight */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-neutral-dark to-gray-800 p-8 md:p-12">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-1">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-gold/10 text-brand-gold border border-brand-gold/20 text-sm font-medium mb-4">
                  <Award className="h-4 w-4" />
                  UNESCO Heritage
                </div>
                <h2 className="text-3xl font-bold text-white mb-3">Gifaataa Festival</h2>
                <p className="text-gray-300 leading-relaxed mb-6">
                  The Gifaataa festival is the crown jewel of Wolaita culture, recognized by UNESCO as
                  an Intangible Cultural Heritage of Humanity. This ancient celebration brings together
                  communities in a vibrant display of music, dance, and spiritual ritual.
                </p>
                <Link
                  href="/culture/gifaataa"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-gold text-neutral-dark font-semibold hover:bg-yellow-400 transition-colors"
                >
                  Explore Gifaataa
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="w-full max-w-xs aspect-square rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                <Award className="h-16 w-16 text-brand-gold" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Culture Facts */}
      <section className="py-16 md:py-20 bg-neutral-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Wolaita Traditions"
            subtitle="A rich tapestry of language, music, spirituality, and artisan craftsmanship."
            badge="Heritage"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mt-12">
            {cultureFacts.map((fact) => (
              <div
                key={fact.id}
                className="p-6 rounded-2xl bg-white border border-gray-100 hover:shadow-md transition-shadow"
              >
                <h3 className="text-lg font-bold text-gray-900 mb-2">{fact.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{fact.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Monarchy Timeline */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="The Kawo Monarchy"
            subtitle="Centuries of royal leadership that shaped Wolaita's identity and governance."
            badge="History"
          />
          <div className="mt-12 space-y-8 max-w-3xl mx-auto">
            {monarchyEras.map((era, i) => (
              <div key={era.id} className="flex gap-6">
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-brand-gold text-neutral-dark flex items-center justify-center font-bold text-sm">
                    {i + 1}
                  </div>
                  {i < monarchyEras.length - 1 && (
                    <div className="w-0.5 flex-1 bg-brand-gold/20 mt-2" />
                  )}
                </div>
                <div className="pb-8">
                  <p className="text-xs font-semibold text-brand-gold uppercase tracking-wider mb-1">
                    {era.period}
                  </p>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{era.era}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{era.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
