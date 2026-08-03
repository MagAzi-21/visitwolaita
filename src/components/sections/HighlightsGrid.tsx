import { Mountain, Landmark, UtensilsCrossed, Sparkles } from 'lucide-react';
import Link from 'next/link';

const highlights = [
  {
    icon: Mountain,
    title: 'Natural Wonders',
    description: 'Mount Damota, Ajora Falls, and the Rift Valley landscapes.',
    href: '/destinations',
    color: 'text-emerald-700',
    bg: 'bg-emerald-700/10',
  },
  {
    icon: Landmark,
    title: 'Rich Heritage',
    description: 'Explore the Kawo monarchy and ancient cultural sites.',
    href: '/culture',
    color: 'text-brand-gold',
    bg: 'bg-brand-gold/10',
  },
  {
    icon: UtensilsCrossed,
    title: 'Unique Cuisine',
    description: 'Taste Bulla, Kocho, and traditional Wolaita dishes.',
    href: '/cuisine',
    color: 'text-brand-red',
    bg: 'bg-brand-red/10',
  },
  {
    icon: Sparkles,
    title: 'UNESCO Gifaataa',
    description: 'Witness the world-renowned Gifaata cultural festival.',
    href: '/culture/gifaataa',
    color: 'text-purple-600',
    bg: 'bg-purple-600/10',
  },
];

export default function HighlightsGrid() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {highlights.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="group flex flex-col items-center text-center p-8 rounded-2xl border border-gray-100 hover:border-gray-200 hover:shadow-lg transition-all duration-300"
            >
              <div className={`w-14 h-14 rounded-xl ${item.bg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                <item.icon className={`h-7 w-7 ${item.color}`} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{item.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
