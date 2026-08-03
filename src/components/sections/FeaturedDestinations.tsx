import SectionHeader from '@/components/common/SectionHeader';
import DestinationCard from '@/components/ui/DestinationCard';
import { getFeaturedDestinations } from '@/data/destinations';

export default function FeaturedDestinations() {
  const featured = getFeaturedDestinations();

  return (
    <section className="py-20 md:py-28 bg-neutral-light">
      <div className="flex flex-col space-y-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Featured Destinations"
          subtitle="From majestic mountains to cascading waterfalls, discover the most breathtaking places in Wolaita."
          badge="Top Picks"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featured.map((dest) => (
            <DestinationCard key={dest.id} destination={dest} />
          ))}
        </div>
      </div>
    </section>
  );
}
