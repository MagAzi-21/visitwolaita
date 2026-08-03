import { Metadata } from 'next';
import Link from 'next/link';
import { Award, ArrowRight, Check } from 'lucide-react';
import { gifaataaEvent, gifaataaTimeline } from '@/data/events';

export const metadata: Metadata = {
  title: 'Gifaataa Festival — UNESCO Heritage | Visit Wolaita',
  description:
    'Explore the UNESCO-inscribed Gifaataa festival — a celebration of Wolaita identity through music, dance, and ancient rituals.',
};

export default function GifaataaPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative w-full py-20 md:py-32 bg-neutral-dark overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-gold/15 to-brand-red/10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-gold/10 text-brand-gold border border-brand-gold/20 text-sm font-medium mb-6">
            <Award className="h-4 w-4" />
            UNESCO Intangible Cultural Heritage
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-4">
            Gifaataa Festival
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            {gifaataaEvent.shortSummary}
          </p>
        </div>
      </section>

      {/* About */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-6">
              <h2 className="text-3xl font-bold text-gray-900">About Gifaataa</h2>
              <p className="text-gray-600 leading-relaxed text-lg">{gifaataaEvent.description}</p>

              <div className="p-6 rounded-2xl bg-brand-gold/5 border border-brand-gold/20">
                <p className="text-sm text-gray-700">
                  <span className="font-semibold">Celebration Period:</span>{' '}
                  {gifaataaEvent.dateOrSeason}
                </p>
              </div>
            </div>

            {/* Significance */}
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-gray-900">Cultural Significance</h3>
              <div className="space-y-3">
                {gifaataaEvent.significance.map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-brand-green mt-0.5 flex-shrink-0" />
                    <p className="text-sm text-gray-600">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 md:py-20 bg-neutral-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Festival Timeline</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              A step-by-step look at how the Gifaataa festival unfolds.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {gifaataaTimeline.map((step) => (
              <div
                key={step.step}
                className="flex flex-col p-6 rounded-2xl bg-white border border-gray-100 hover:shadow-md transition-shadow"
              >
                <div className="w-10 h-10 rounded-full bg-brand-gold text-neutral-dark flex items-center justify-center font-bold text-sm mb-4">
                  {step.step}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20 bg-neutral-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Experience Gifaataa</h2>
          <p className="text-gray-300 mb-8 max-w-xl mx-auto">
            Plan your visit to Wolaita and witness this UNESCO-recognized cultural celebration
            firsthand.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/plan-your-trip"
              className="px-8 py-3.5 rounded-xl bg-brand-gold text-neutral-dark font-semibold hover:bg-yellow-400 transition-colors inline-flex items-center gap-2"
            >
              Plan Your Trip
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="px-8 py-3.5 rounded-xl bg-white/10 text-white font-medium hover:bg-white/20 transition-colors border border-white/10"
            >
              Contact for Details
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
