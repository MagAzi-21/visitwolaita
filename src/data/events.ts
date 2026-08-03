import { CulturalEvent, TimelineStep } from '@/types/event';

export const gifaataaEvent: CulturalEvent = {
  id: 'gifaataa-1',
  title: 'Gifaataa Festival',
  isUnesco: true,
  dateOrSeason: 'Celebrated during the Ethiopian months of Tikimt–Megabit (September–March)',
  shortSummary:
    'A UNESCO-recognized intangible cultural heritage celebrating Wolaita identity through music, dance, and communal rituals.',
  description:
    'Gifaataa is the most significant cultural festival of the Wolaita people, recognized by UNESCO as an Intangible Cultural Heritage of Humanity. This ancient celebration brings together communities to honor their ancestors, celebrate agricultural abundance, and reinforce social bonds. The festival features elaborate traditional dances, rhythmic drumming, vibrant costumes, and ceremonial rituals that have been passed down through centuries. Gifaataa is not merely a celebration — it is a living expression of Wolaita identity, spirituality, and communal harmony.',
  significance: [
    'UNESCO Intangible Cultural Heritage of Humanity',
    'Preserves ancient Wolaita oral traditions and rituals',
    'Strengthens communal identity and social cohesion',
    'Features traditional Wolaita music and dance forms',
    'Connects modern Wolaita people to their ancestral heritage',
  ],
  bannerImage: '/images/culture/gifaataa-banner.jpg',
};

export const gifaataaTimeline: TimelineStep[] = [
  {
    step: 1,
    title: 'Preparation & Gathering',
    description:
      'Communities prepare traditional attire, cook special foods, and gather from surrounding villages. Elders bless the ceremonial grounds.',
  },
  {
    step: 2,
    title: 'Opening Ceremony',
    description:
      'The festival opens with the lighting of a ceremonial fire and prayers led by community elders, invoking ancestral blessings.',
  },
  {
    step: 3,
    title: 'Traditional Dances',
    description:
      'Groups perform the distinctive Wolaita dances — rhythmic shoulder movements, synchronized formations, and call-and-response singing.',
  },
  {
    step: 4,
    title: 'Music & Drumming',
    description:
      'Traditional drums (kebero) and wind instruments fill the air as musicians perform ancient melodies specific to the Gifaataa celebration.',
  },
  {
    step: 5,
    title: 'Storytelling & Oral History',
    description:
      'Elders recount the history of the Wolaita people, the legacy of the Kawo monarchy, and the significance of cultural preservation.',
  },
  {
    step: 6,
    title: 'Communal Feast',
    description:
      'The celebration culminates in a grand communal feast featuring traditional dishes — Bulla, Kocho, and locally brewed beverages.',
  },
];

export const otherEvents: CulturalEvent[] = [
  {
    id: 'cultivation-1',
    title: 'Harvest Celebration',
    isUnesco: false,
    dateOrSeason: 'End of harvest season (September–October)',
    shortSummary: 'A joyous community celebration marking the end of the agricultural harvest.',
    description:
      'After months of cultivating enset and other crops, Wolaita communities come together to celebrate a successful harvest with music, dance, and feasting.',
    significance: [
      'Marks the end of the agricultural cycle',
      'Community thanksgiving rituals',
      'Traditional food preparation and sharing',
    ],
    bannerImage: '/images/culture/harvest.jpg',
  },
  {
    id: 'wedding-1',
    title: 'Traditional Wedding Ceremonies',
    isUnesco: false,
    dateOrSeason: 'Year-round',
    shortSummary: 'Elaborate multi-day wedding celebrations rooted in Wolaita tradition.',
    description:
      'Wolaita weddings are multi-day affairs featuring negotiation ceremonies, traditional music, vibrant processions, and communal feasting that bring entire villages together.',
    significance: [
      'Strengthens family and community bonds',
      'Preserves traditional marriage customs',
      'Features distinctive Wolaita bridal attire',
    ],
    bannerImage: '/images/culture/wedding.jpg',
  },
];
