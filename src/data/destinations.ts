import { Destination } from '@/types/destination';

export const destinations: Destination[] = [
  {
    id: '1',
    slug: 'sodo-town',
    title: 'Sodo Town',
    category: 'cultural',
    shortDescription: 'The vibrant capital of Wolaita Zone, blending modern urban life with deep-rooted cultural heritage.',
    fullDescription:
      'Sodo (also known as Wolaita Sodo) is the administrative capital of the Wolaita Zone in the Southern Nations, Nationalities, and Peoples\' Region of Ethiopia. The town serves as the cultural and economic hub of the Wolaita people, offering visitors a unique blend of modern urban amenities and traditional Wolaita heritage. Explore bustling markets, sample local cuisine, and experience the warm hospitality that defines Wolaita culture.',
    location: 'Wolaita Zone, SNNPR, Ethiopia',
    coverImage: '/images/destination/sodo-town.jpg',
    galleryImages: [
      '/images/destination/sodo-town-1.jpg',
      '/images/destination/sodo-town-2.jpg',
      '/images/destination/sodo-town-3.jpg',
    ],
    featured: true,
    coordinates: { lat: 6.8403, lng: 37.7547 },
  },
  {
    id: '2',
    slug: 'mount-damota',
    title: 'Mount Damota',
    category: 'nature',
    shortDescription: 'A majestic mountain offering breathtaking panoramic views of the lush Wolaita landscape.',
    fullDescription:
      'Mount Damota rises dramatically from the Wolaita plateau, reaching an elevation of approximately 2,700 meters above sea level. This iconic mountain is a defining feature of the Wolaita landscape, offering trekkers and nature enthusiasts spectacular panoramic views of the surrounding valleys, terraced farmlands, and distant mountain ranges. The slopes are rich with diverse flora and fauna, and local legends imbue the mountain with deep spiritual significance for the Wolaita people.',
    location: 'Southern Wolaita, Ethiopia',
    coverImage: '/images/destination/mount-damota.jpg',
    galleryImages: [
      '/images/destination/mount-damota-1.jpg',
      '/images/destination/mount-damota-2.jpg',
    ],
    featured: true,
    coordinates: { lat: 6.7500, lng: 37.7000 },
  },
  {
    id: '3',
    slug: 'ajora-falls',
    title: 'Ajora Falls',
    category: 'nature',
    shortDescription: 'A stunning cascading waterfall hidden within Wolaita\'s tropical forest landscape.',
    fullDescription:
      'Ajora Falls is one of the most spectacular natural wonders in the Wolaita Zone. This magnificent waterfall cascades through lush tropical vegetation, creating a mesmerizing display of water and mist. The surrounding area is rich in biodiversity, with endemic bird species and tropical plants. A moderate trek through scenic farmland and forest leads visitors to this hidden gem, making it a perfect destination for eco-tourism and adventure seekers.',
    location: 'Lake Zone, Wolaita, Ethiopia',
    coverImage: '/images/destination/ajora-falls.jpg',
    galleryImages: [
      '/images/destination/ajora-falls-1.jpg',
      '/images/destination/ajora-falls-2.jpg',
    ],
    featured: true,
    coordinates: { lat: 6.8200, lng: 37.6800 },
  },
  {
    id: '4',
    slug: 'moko-ona',
    title: 'Moko Ona',
    category: 'historical',
    shortDescription: 'An ancient historical site preserving the legacy of the Wolaita Kingdom.',
    fullDescription:
      'Moko Ona is a significant historical and archaeological site in Wolaita that preserves remnants of the ancient Wolaita Kingdom. This site features traditional stone structures, ceremonial grounds, and artifacts that tell the story of the Kawo monarchy — the royal lineage that ruled Wolaita for centuries. Visitors can explore the ruins, learn about the sophisticated political and social systems of the Wolaita Kingdom, and gain insight into the pre-colonial history of southern Ethiopia.',
    location: 'Historical Wolaita, Ethiopia',
    coverImage: '/images/destination/moko-ona.jpg',
    galleryImages: [
      '/images/destination/moko-ona-1.jpg',
      '/images/destination/moko-ona-2.jpg',
    ],
    featured: false,
    coordinates: { lat: 6.7800, lng: 37.7200 },
  },
  {
    id: '5',
    slug: 'lake-abaya',
    title: 'Lake Abaya',
    category: 'nature',
    shortDescription: 'One of Ethiopia\'s largest Rift Valley lakes, bordering the Wolaita region.',
    fullDescription:
      'Lake Abaya is the second-largest lake in Ethiopia, situated along the Great Rift Valley and bordering the southern edge of the Wolaita Zone. Its reddish-brown waters are home to diverse fish species, and the surrounding landscapes feature hot springs, volcanic formations, and rich birdlife. The lake holds spiritual significance for local communities and offers opportunities for boat tours, birdwatching, and cultural encounters with fishing villages along its shores.',
    location: 'Rift Valley, Southern Ethiopia',
    coverImage: '/images/destination/lake-abaya.jpg',
    galleryImages: [
      '/images/destination/lake-abaya-1.jpg',
      '/images/destination/lake-abaya-2.jpg',
    ],
    featured: false,
    coordinates: { lat: 6.6000, lng: 37.8000 },
  },
  {
    id: '6',
    slug: 'enset-farms',
    title: 'Enset (False Banana) Farms',
    category: 'cultural',
    shortDescription: 'Explore the iconic enset plantations that sustain Wolaita\'s unique culinary tradition.',
    fullDescription:
      'Enset, commonly known as the "false banana" plant, is the backbone of Wolaita agriculture and cuisine. These distinctive plantations dot the Wolaita landscape, with the starchy stem and corm processed into the beloved food staple "Bulla" and the fermented dish "Kocho." Visitors can tour working enset farms, learn the traditional processing techniques passed down through generations, and taste fresh enset-based dishes prepared by local families.',
    location: 'Wolaita Zone, Ethiopia',
    coverImage: '/images/destination/enset-farms.jpg',
    galleryImages: [
      '/images/destination/enset-farms-1.jpg',
      '/images/destination/enset-farms-2.jpg',
    ],
    featured: false,
    coordinates: { lat: 6.8100, lng: 37.7400 },
  },
];

export function getFeaturedDestinations(): Destination[] {
  return destinations.filter((d) => d.featured);
}

export function getDestinationBySlug(slug: string): Destination | undefined {
  return destinations.find((d) => d.slug === slug);
}

export function getDestinationsByCategory(category: Destination['category']): Destination[] {
  return destinations.filter((d) => d.category === category);
}
