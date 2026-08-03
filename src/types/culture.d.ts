export interface CultureFact {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface MonarchyEra {
  id: string;
  era: string;
  period: string;
  description: string;
}

export interface CuisineItem {
  id: string;
  name: string;
  description: string;
  ingredients: string[];
  category: 'staple' | 'beverage' | 'snack';
  image: string;
}

export interface TravelTip {
  id: string;
  title: string;
  content: string;
  icon: string;
}

export interface Accommodation {
  id: string;
  name: string;
  type: 'hotel' | 'guesthouse' | 'resort';
  priceRange: string;
  description: string;
  location: string;
}

export interface TransportRoute {
  id: string;
  from: string;
  to: string;
  duration: string;
  mode: string;
  notes: string;
}
