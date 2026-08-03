import { Metadata } from 'next';
import {
  Plane,
  Map,
  Calendar,
  Backpack,
  Heart,
  Clock,
  Bus,
} from 'lucide-react';
import SectionHeader from '@/components/common/SectionHeader';
import { travelTips, accommodations, transportRoutes } from '@/data/culture';

export const metadata: Metadata = {
  title: 'Plan Your Trip — Visit Wolaita',
  description:
    'Everything you need to know to plan your visit to Wolaita — transportation, accommodation, and travel tips.',
};

const iconMap: Record<string, React.ElementType> = {
  Calendar,
  Plane,
  Backpack,
  Heart,
};

export default function PlanYourTripPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative w-full py-20 md:py-28 bg-neutral-dark overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-green/10 to-brand-gold/10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white mb-4">
            Plan Your Trip
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Everything you need to know to visit Wolaita — from transportation and accommodation
            to practical travel tips.
          </p>
        </div>
      </section>

      {/* Travel Tips */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Travel Tips"
            subtitle="Essential information to make your trip to Wolaita smooth and enjoyable."
            badge="Before You Go"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mt-12">
            {travelTips.map((tip) => {
              const Icon = iconMap[tip.icon] || Map;
              return (
                <div
                  key={tip.id}
                  className="p-6 rounded-2xl border border-gray-100 hover:shadow-md transition-shadow"
                >
                  <div className="w-12 h-12 rounded-xl bg-brand-green/10 flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-brand-green" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{tip.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{tip.content}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Transportation */}
      <section className="py-16 md:py-20 bg-neutral-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Getting There"
            subtitle="Transportation routes to and around Wolaita."
            badge="Transport"
          />
          <div className="mt-12 space-y-6">
            {transportRoutes.map((route) => (
              <div
                key={route.id}
                className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8 p-6 rounded-2xl bg-white border border-gray-100"
              >
                <div className="flex items-center gap-3 md:w-64 flex-shrink-0">
                  <Bus className="h-5 w-5 text-brand-green" />
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{route.from}</p>
                    <p className="text-xs text-gray-500">to {route.to}</p>
                  </div>
                </div>
                <div className="flex items-center gap-6 text-sm text-gray-600 flex-1">
                  <div className="flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-gray-400" />
                    <span>{route.duration}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-medium">{route.mode}</span>
                  </div>
                </div>
                <p className="text-xs text-gray-500 md:text-right md:max-w-xs">
                  {route.notes}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Accommodation */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Where to Stay"
            subtitle="Comfortable accommodation options in and around Wolaita Sodo."
            badge="Accommodation"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {accommodations.map((acc) => (
              <div
                key={acc.id}
                className="flex flex-col p-6 rounded-2xl border border-gray-100 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="px-2.5 py-0.5 rounded-full bg-brand-green/10 text-brand-green text-xs font-semibold capitalize">
                    {acc.type}
                  </span>
                  <span className="text-sm font-bold text-gray-900">{acc.priceRange}</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{acc.name}</h3>
                <p className="text-xs text-gray-500 mb-3">{acc.location}</p>
                <p className="text-sm text-gray-600 leading-relaxed flex-1">{acc.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
