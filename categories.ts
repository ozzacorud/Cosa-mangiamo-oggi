// app/constants/categories.ts
export const CATEGORIES = {
  'verdura-frutta': {
    id: 'verdura-frutta',
    name: 'Verdura e Frutta',
    icon: 'fruit-cherries',
    color: '#47C383',
  },
  'carne-pesce': {
    id: 'carne-pesce',
    name: 'Carne e Pesce',
    icon: 'food-steak',
    color: '#FF6B6B',
  },
  'latticini-uova': {
    id: 'latticini-uova',
    name: 'Latticini e Uova',
    icon: 'cheese',
    color: '#FFD93D',
  },
  'cereali-legumi': {
    id: 'cereali-legumi',
    name: 'Cereali e Legumi',
    icon: 'rice',
    color: '#A47551',
  },
  'condimenti-spezie': {
    id: 'condimenti-spezie',
    name: 'Condimenti e Spezie',
    icon: 'shaker',
    color: '#95E1D3',
  },
  'altro': {
    id: 'altro',
    name: 'Altro',
    icon: 'dots-horizontal',
    color: '#9CA3AF',
  },
};

export type CategoryId = keyof typeof CATEGORIES;

export const getCategoryInfo = (categoryId: CategoryId) => {
  return CATEGORIES[categoryId] || CATEGORIES.altro;
};

export const CATEGORY_LIST = Object.values(CATEGORIES);
