'use client';

import { useState } from 'react';
import DestinationCard from '@/components/ui/DestinationCard';
import { destinations } from '@/data/destinations';
import { cn } from '@/lib/utils';

const filters = [
  { value: 'all', label: 'All' },
  { value: 'nature', label: 'Nature' },
  { value: 'historical', label: 'Historical' },
  { value: 'cultural', label: 'Cultural' },
] as const;

type FilterValue = (typeof filters)[number]['value'];

export default function DestinationsPage() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>('all');

  const filtered =
    activeFilter === 'all'
      ? destinations
      : destinations.filter((d) => d.category === activeFilter);

  return (
    <>
      {/* Hero */}
      <section className="relative w-full py-20 md:py-28 bg-neutral-dark overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-red/10 to-brand-green/10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white mb-4">
            Destinations
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Discover the natural wonders, historical sites, and cultural treasures of Wolaita.
          </p>
        </div>
      </section>

      {/* Filter + Grid */}
      <section className="py-16 md:py-20 bg-neutral-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter Bar */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
            {filters.map((f) => (
              <button
                key={f.value}
                onClick={() => setActiveFilter(f.value)}
                className={cn(
                  'px-5 py-2.5 rounded-xl text-sm font-medium transition-colors',
                  activeFilter === f.value
                    ? 'bg-brand-red text-white'
                    : 'bg-white text-gray-600 border border-gray-200 hover:border-brand-red hover:text-brand-red'
                )}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((dest) => (
              <DestinationCard key={dest.id} destination={dest} />
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16 text-gray-500">
              No destinations found for this category.
            </div>
          )}
        </div>
      </section>
    </>
  );
}
