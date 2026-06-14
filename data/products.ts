export interface Product {
  id: string;
  name: string;
  origin: string;
  region: string;
  notes: string[];
  price: number;
  weight: string;
  roast: 'Light' | 'Medium-Light' | 'Medium' | 'Medium-Dark' | 'Dark';
  process: string;
  description: string;
  isBestSeller?: boolean;
  isNew?: boolean;
  /** Placeholder gradient stop colors for image */
  gradientFrom: string;
  gradientTo: string;
}

export const products: Product[] = [
  {
    id: 'kopi-drip-House-Blend',
    name: 'Kopi Drip House Blend',
    origin: 'House Blend',
    region: 'Nusantara',
    notes: ['Chocolate', 'Brown Sugar', 'Balanced'],
    price: 65000,
    weight: '10 Sachet (10g)',
    roast: 'Medium',
    process: 'Blended',
    description: 'Solusi ngopi praktis di mana saja. Dikemas dalam drip bag praktis, blend khusus kami menghasilkan kopi yang bersih, manis, dan sangat seimbang. Cukup tuangkan air panas dan nikmati.',
    isBestSeller: true,
    isNew: false,
    gradientFrom: '#B76E52',
    gradientTo: '#7A4030',
  },
  {
    id: 'kopi-drip-liberika',
    name: 'Kopi drip Liberika',
    origin: 'Tanjung Jabung',
    region: 'Jambi',
    notes: ['Jackfruit', 'Earthy', 'Low Acidity'],
    price: 85000,
    weight: '250gr',
    roast: 'Medium-Dark',
    process: 'Natural',
    description: 'Spesies kopi langka (Coffea liberica) yang ditanam di lahan gambut. Kopi ini memiliki profil rasa unik dengan aroma nangka (jackfruit) yang khas, body yang tebal, dan keasaman yang sangat rendah.',
    isBestSeller: true,
    isNew: true,
    gradientFrom: '#5C3820',
    gradientTo: '#2E1A0E',
  }
];

export const bestSellers = products.filter((p) => p.isBestSeller);
