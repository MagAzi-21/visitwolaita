import { Metadata } from 'next';
import { cuisineItems } from '@/data/cuisine';
import { UtensilsCrossed } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Traditional Cuisine — Visit Wolaita',
  description:
    'Taste the unique culinary traditions of Wolaita — Bulla, Kocho, Mitchira, and more.',
};

const categoryLabels = {
  staple: { label: 'Staple Foods', color: 'bg-emerald-700/10 text-emerald-700' },
  beverage: { label: 'Beverages', color: 'bg-brand-gold/10 text-amber-700' },
  snack: { label: 'Snacks', color: 'bg-brand-red/10 text-brand-red' },
};

export default function CuisinePage() {
  const staples = cuisineItems.filter((c) => c.category === 'staple');
  const beverages = cuisineItems.filter((c) => c.category === 'beverage');
  const snacks = cuisineItems.filter((c) => c.category === 'snack');

  const sections = [
    { items: staples, ...categoryLabels.staple },
    { items: snacks, ...categoryLabels.snack },
    { items: beverages, ...categoryLabels.beverage },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative w-full py-20 md:py-28 bg-neutral-dark overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-red/10 to-brand-gold/10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white mb-4">
            Traditional Cuisine
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Explore the unique culinary heritage of Wolaita — centered around the iconic enset plant
            and centuries-old preparation techniques.
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <div className="w-14 h-14 rounded-xl bg-brand-red/10 flex items-center justify-center mx-auto mb-6">
              <UtensilsCrossed className="h-7 w-7 text-brand-red" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              The Heart of Wolaita: Enset
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Enset, known as the &quot;false banana&quot; plant, is the foundation of Wolaita cuisine. Its
              starchy stem and corm are processed into Bulla, Kocho, and other beloved dishes that
              have sustained the Wolaita people for generations. This unique agricultural and culinary
              tradition is found nowhere else in the world.
            </p>
          </div>
        </div>
      </section>

      {/* Food Sections */}
      {sections.map(
        (section) =>
          section.items.length > 0 && (
            <section
              key={section.label}
              className="py-16 md:py-20 bg-neutral-light"
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center gap-3 mb-8">
                  <span
                    className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${section.color}`}
                  >
                    {section.label}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {section.items.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-col rounded-2xl overflow-hidden bg-white border border-gray-100 hover:shadow-lg transition-shadow"
                    >
                      {/* Image placeholder */}
                      <div className="aspect-[16/9] bg-gray-100 flex items-center justify-center">
                        <UtensilsCrossed className="h-10 w-10 text-gray-300" />
                      </div>

                      <div className="p-6 flex flex-col flex-1">
                        <h3 className="text-xl font-bold text-gray-900 mb-2">{item.name}</h3>
                        <p className="text-sm text-gray-600 leading-relaxed mb-4 flex-1">
                          {item.description}
                        </p>
                        <div>
                          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                            Key Ingredients
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {item.ingredients.map((ing) => (
                              <span
                                key={ing}
                                className="px-2.5 py-0.5 rounded-full bg-gray-100 text-xs text-gray-600"
                              >
                                {ing}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )
      )}
    </>
  );
}
