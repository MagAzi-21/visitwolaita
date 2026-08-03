import Link from 'next/link';
import SectionHeader from '@/components/common/SectionHeader';
import { cultureFacts } from '@/data/culture';
import { Languages, Music, Sparkles, Palette, ArrowRight } from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
  Languages,
  Music,
  Sparkles,
  Palette,
};

export default function CulturalPreview() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Wolaita Culture"
          subtitle="A living heritage of music, dance, craftsmanship, and spiritual tradition spanning centuries."
          badge="Heritage"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
          {cultureFacts.map((fact) => {
            const Icon = iconMap[fact.icon] || Sparkles;
            return (
              <div
                key={fact.id}
                className="flex flex-col p-6 rounded-2xl border border-gray-100 hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-red/10 flex items-center justify-center mb-4">
                  <Icon className="h-6 w-6 text-brand-red" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{fact.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed flex-1">{fact.description}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/culture"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-red text-white font-medium hover:bg-red-700 transition-colors"
          >
            Explore Culture & Heritage
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
