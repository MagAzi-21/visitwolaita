export interface Destination {
  id: string;
  slug: string;
  title: string;
  category: 'nature' | 'historical' | 'cultural';
  shortDescription: string;
  fullDescription: string;
  location: string;
  coverImage: string;
  galleryImages: string[];
  featured: boolean;
  coordinates?: { lat: number; lng: number };
}
