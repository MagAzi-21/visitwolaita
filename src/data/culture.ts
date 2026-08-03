import { CultureFact, MonarchyEra, TravelTip, Accommodation, TransportRoute } from '@/types/culture';

export const cultureFacts: CultureFact[] = [
  {
    id: 'language',
    title: 'Wolaita Language',
    description:
      'Wolaita (also spelled Wolaytta) is a Cushitic language spoken by over 2 million people. It has a rich oral tradition of poetry, proverbs, and storytelling that has been preserved for generations.',
    icon: 'Languages',
  },
  {
    id: 'music',
    title: 'Traditional Music & Dance',
    description:
      'Wolaita music is characterized by rhythmic drumming (kebero), distinctive shoulder-shaking dances, and call-and-response singing that accompanies every major life event and celebration.',
    icon: 'Music',
  },
  {
    id: 'religion',
    title: 'Spiritual Heritage',
    description:
      'The Wolaita people have a deep spiritual tradition rooted in ancestor veneration and nature worship, which continues to influence their cultural practices alongside Christianity and Islam.',
    icon: 'Sparkles',
  },
  {
    id: 'crafts',
    title: 'Artisan Crafts',
    description:
      'Wolaita artisans are known for their intricate basket weaving, pottery, and textile work. These crafts are both functional and symbolic, often featuring geometric patterns with cultural meaning.',
    icon: 'Palette',
  },
];

export const monarchyEras: MonarchyEra[] = [
  {
    id: 'early',
    era: 'Early Kingdom',
    period: 'Pre-15th Century',
    description:
      'The Wolaita Kingdom emerged as a powerful polity in the Ethiopian highlands, establishing sophisticated governance structures and a distinct cultural identity that set it apart from neighboring kingdoms.',
  },
  {
    id: 'golden',
    era: 'Golden Age of the Kawo',
    period: '15th–19th Century',
    description:
      'Under the Kawo monarchy, Wolaita reached its cultural and political peak. The Kawos ruled from elaborate palaces, commissioned grand architecture, and presided over a thriving agricultural economy based on enset cultivation.',
  },
  {
    id: 'modern',
    era: 'Modern Era',
    period: '20th Century–Present',
    description:
      'Following the integration into the modern Ethiopian state, the Wolaita people have preserved their cultural identity while adapting to contemporary life. The legacy of the Kawo monarchy remains a source of immense pride.',
  },
];

export const travelTips: TravelTip[] = [
  {
    id: 'best-time',
    title: 'Best Time to Visit',
    content:
      'The dry season (October–February) offers the best weather for exploring outdoor attractions. The Gifaataa festival season (September–March) is the ideal cultural immersion period.',
    icon: 'Calendar',
  },
  {
    id: 'getting-there',
    title: 'Getting There',
    content:
      'Wolaita Sodo is accessible by bus from Addis Ababa (approximately 6–8 hours) or Hawassa (approximately 3–4 hours). Domestic flights are available to nearby airports.',
    icon: 'Plane',
  },
  {
    id: 'what-to-pack',
    title: 'What to Pack',
    content:
      'Bring layers for varying temperatures, comfortable walking shoes for treks, a rain jacket for unexpected showers, and a camera to capture the stunning landscapes.',
    icon: 'Backpack',
  },
  {
    id: 'local-tips',
    title: 'Local Etiquette',
    content:
      'Greet elders respectfully, ask permission before photographing people, and accept coffee or food offerings as a sign of hospitality. Learning a few Wolaita phrases will be warmly appreciated.',
    icon: 'Heart',
  },
];

export const accommodations: Accommodation[] = [
  {
    id: 'hotel-1',
    name: 'Wolaita Sodo Hotel',
    type: 'hotel',
    priceRange: '$$',
    description: 'A centrally located hotel offering comfortable rooms, modern amenities, and easy access to Sodo\'s main attractions.',
    location: 'Sodo Town Center',
  },
  {
    id: 'hotel-2',
    name: 'Damota View Resort',
    type: 'resort',
    priceRange: '$$$',
    description: 'A scenic resort with stunning views of Mount Damota, featuring landscaped gardens, restaurant, and guided trek arrangements.',
    location: 'Mount Damota Road',
  },
  {
    id: 'guesthouse-1',
    name: 'Heritage Guesthouse',
    type: 'guesthouse',
    priceRange: '$',
    description: 'A cozy family-run guesthouse providing authentic local experience, home-cooked meals, and personalized cultural tours.',
    location: 'Near Sodo Market',
  },
];

export const transportRoutes: TransportRoute[] = [
  {
    id: 'route-1',
    from: 'Addis Ababa',
    to: 'Wolaita Sodo',
    duration: '6–8 hours',
    mode: 'Bus / Private Car',
    notes: 'Regular bus services depart from Arat Kilo bus station. The road passes through scenic highlands.',
  },
  {
    id: 'route-2',
    from: 'Hawassa',
    to: 'Wolaita Sodo',
    duration: '3–4 hours',
    mode: 'Bus / Minibus',
    notes: 'Frequent minibus services available from Hawassa bus terminal. Route passes through the Rift Valley.',
  },
  {
    id: 'route-3',
    from: 'Sodo Town',
    to: 'Mount Damota',
    duration: '1–2 hours',
    mode: 'Local Transport / Trek',
    notes: 'Accessible by local bajaj (auto-rickshaw) followed by a scenic mountain trek.',
  },
  {
    id: 'route-4',
    from: 'Sodo Town',
    to: 'Ajora Falls',
    duration: '2–3 hours',
    mode: 'Trek',
    notes: 'A guided trek through farmland and forest. Hire a local guide at the Sodo tourism office.',
  },
];
