import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, MapPin, Navigation } from 'lucide-react';
import { destinations, getDestinationBySlug } from '@/data/destinations';
import CategoryBadge from '@/components/ui/CategoryBadge';
import type { Metadata } from 'next';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return destinations.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const dest = getDestinationBySlug(slug);
  if (!dest) return { title: 'Not Found' };
  return {
    title: `${dest.title} — Visit Wolaita`,
    description: dest.shortDescription,
  };
}

export default async function DestinationDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const dest = getDestinationBySlug(slug);

  if (!dest) notFound();

  return (
    <>
      {/* Hero */}
      <section className="relative w-full py-20 md:py-32 bg-neutral-dark overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-red/10 to-brand-green/10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Link
            href="/destinations"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8 text-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Destinations
          </Link>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <CategoryBadge category={dest.category} className="mb-4" />
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white">
                {dest.title}
              </h1>
            </div>
            <div className="flex items-center gap-2 text-gray-400">
              <MapPin className="h-4 w-4" />
              <span className="text-sm">{dest.location}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Cover image placeholder */}
              <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-gray-100">
                <div className="absolute inset-0 bg-gradient-to-br from-brand-red/10 to-brand-green/10 flex items-center justify-center">
                  <MapPin className="h-16 w-16 text-gray-300" />
                </div>
              </div>

              <div className="prose prose-lg max-w-none">
                <h2 className="text-2xl font-bold text-gray-900">About {dest.title}</h2>
                <p className="text-gray-600 leading-relaxed">{dest.fullDescription}</p>
              </div>

              {/* Gallery */}
              {dest.galleryImages.length > 0 && (
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Gallery</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {dest.galleryImages.map((img, i) => (
                      <div
                        key={i}
                        className="aspect-square rounded-xl overflow-hidden bg-gray-100 flex items-center justify-center"
                      >
                        <MapPin className="h-8 w-8 text-gray-300" />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <div className="p-6 rounded-2xl border border-gray-100 bg-gray-50">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Info</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-brand-red mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">Location</p>
                      <p className="text-sm text-gray-600">{dest.location}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Navigation className="h-5 w-5 text-brand-green mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">Category</p>
                      <p className="text-sm text-gray-600 capitalize">{dest.category}</p>
                    </div>
                  </div>
                  {dest.coordinates && (
                    <div className="flex items-start gap-3">
                      <Navigation className="h-5 w-5 text-brand-gold mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">Coordinates</p>
                        <p className="text-sm text-gray-600">
                          {dest.coordinates.lat.toFixed(4)}, {dest.coordinates.lng.toFixed(4)}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <Link
                href="/plan-your-trip"
                className="block w-full px-6 py-3 rounded-xl bg-brand-red text-white text-center font-medium hover:bg-red-700 transition-colors"
              >
                Plan Your Visit
              </Link>

              <Link
                href="/contact"
                className="block w-full px-6 py-3 rounded-xl bg-white text-gray-900 text-center font-medium border border-gray-200 hover:border-brand-red hover:text-brand-red transition-colors"
              >
                Contact for Info
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
