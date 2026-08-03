import HeroSection from '@/components/sections/HeroSection';
import HighlightsGrid from '@/components/sections/HighlightsGrid';
import FeaturedDestinations from '@/components/sections/FeaturedDestinations';
import GifaataaBanner from '@/components/sections/GifaataaBanner';
import CulturalPreview from '@/components/sections/CulturalPreview';

export default function Home() {
  return (
    <>
      <HeroSection />
      <HighlightsGrid />
      <FeaturedDestinations />
      <GifaataaBanner />
      <CulturalPreview />
    </>
  );
}
