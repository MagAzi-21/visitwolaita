import { CuisineItem } from '@/types/culture';

export const cuisineItems: CuisineItem[] = [
  {
    id: 'bulla',
    name: 'Bulla',
    description:
      'Bulla is the signature food of Wolaita, made from the starchy pulp of the enset (false banana) plant. The enset stem is scraped, fermented, and squeezed to extract a white starchy powder, which is then mixed with water and cooked into a smooth, elastic dough. Bulla is typically served with spiced butter, chili, and a variety of stews.',
    ingredients: ['Enset pulp', 'Water', 'Spiced butter (niter kibbeh)', 'Berbere chili'],
    category: 'staple',
    image: '/images/cuisine/bulla.jpg',
  },
  {
    id: 'kocho',
    name: 'Kocho',
    description:
      'Kocho is a fermented flatbread made from the enset plant. The processed enset pulp is wrapped in enset leaves and fermented underground for several weeks, developing a distinctive sour flavor. The fermented dough is then baked on a mitad (clay griddle) into a thick, nutritious bread that is a daily staple across Wolaita.',
    ingredients: ['Fermented enset pulp', 'Water'],
    category: 'staple',
    image: '/images/cuisine/kocho.jpg',
  },
  {
    id: 'mitchira',
    name: 'Mitchira',
    description:
      'Mitchira is a beloved Wolaita snack made from roasted barley flour mixed with spiced butter and sometimes honey. This energy-rich food is a popular on-the-go treat and is often served to guests as a sign of hospitality. Its nutty, savory flavor makes it a favorite among both locals and visitors.',
    ingredients: ['Roasted barley flour', 'Spiced butter', 'Honey (optional)'],
    category: 'snack',
    image: '/images/cuisine/mitchira.jpg',
  },
  {
    id: 'wachet',
    name: 'Wachet',
    description:
      'Wachet is a refreshing traditional beverage made from fermented enset juice. Slightly tangy and mildly alcoholic, it is a popular drink served at social gatherings and celebrations. The preparation process involves fermenting enset liquid in clay pots, producing a drink that is both hydrating and culturally significant.',
    ingredients: ['Fermented enset juice', 'Water'],
    category: 'beverage',
    image: '/images/cuisine/wachet.jpg',
  },
  {
    id: 'shamita',
    name: 'Shamita',
    description:
      'Shamita is a thin, porridge-like dish made from roasted barley or enset flour mixed with water and sometimes buttermilk. It is commonly served as a light meal or breakfast dish and is valued for its simplicity and nutritional value. In Wolaita households, shamita is often the first food offered to guests.',
    ingredients: ['Roasted barley flour', 'Water', 'Buttermilk (optional)'],
    category: 'staple',
    image: '/images/cuisine/shamita.jpg',
  },
  {
    id: 'kita',
    name: 'Kita',
    description:
      'Kita is a traditional Wolaita bread baked on a clay griddle (mitad). Made from a simple dough of wheat or barley flour, it is a versatile accompaniment to stews and soups. Kita is also prepared during festivals and special occasions, often enriched with spiced butter and served alongside Bulla.',
    ingredients: ['Wheat or barley flour', 'Water', 'Salt', 'Spiced butter'],
    category: 'staple',
    image: '/images/cuisine/kita.jpg',
  },
];

export function getCuisineByCategory(category: CuisineItem['category']): CuisineItem[] {
  return cuisineItems.filter((c) => c.category === category);
}
