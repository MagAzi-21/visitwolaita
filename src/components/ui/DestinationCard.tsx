import Link from 'next/link';
import { MapPin, ArrowRight } from 'lucide-react';
import { Destination } from '@/types/destination';
import CategoryBadge from './CategoryBadge';

interface DestinationCardProps {
  destination: Destination;
}

export default function DestinationCard({ destination }: DestinationCardProps) {
  return (
    <Link href={`/destinations/${destination.slug}`}>
      <article className="group flex flex-col rounded-2xl overflow-hidden bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 h-full">
        {/* Image */}
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-100">
          <div className="absolute inset-0 bg-gradient-to-br from-brand-red/20 to-brand-green/20 flex items-center justify-center">
            <MapPin className="h-12 w-12 text-gray-300" />
          </div>
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
        </div>

        {/* Body */}
        <div className="p-6 flex flex-col space-y-3 flex-1">
          <div className="flex items-center justify-between">
            <CategoryBadge category={destination.category} />
          </div>

          <h3 className="text-xl font-bold text-gray-900 group-hover:text-brand-red transition-colors">
            {destination.title}
          </h3>

          <p className="line-clamp-2 text-sm text-gray-600 leading-relaxed">
            {destination.shortDescription}
          </p>

          {/* Footer */}
          <div className="mt-auto pt-4 flex items-center justify-between text-sm font-semibold text-gray-900 border-t border-gray-50">
            <div className="flex items-center gap-1.5 text-gray-500">
              <MapPin className="h-3.5 w-3.5" />
              <span className="text-xs">{destination.location}</span>
            </div>
            <span className="flex items-center gap-1 text-brand-red group-hover:gap-2 transition-all">
              Explore <ArrowRight className="h-4 w-4" />
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}
