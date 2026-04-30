import { Game, Product } from './types';

export const GAMES: Game[] = [
  {
    id: 'freefire',
    name: 'Free Fire',
    nameAr: 'فري فاير (شحن فوري)',
    shortName: 'FF',
    color: 'bg-red-600',
    imageUrl: 'https://img.icons8.com/color/512/free-fire.png',
    description: 'شحن جواهر فري فاير فوري عبر المعرف (ID).',
    category: 'Action',
    products: [
      { id: 'ff-110', gameId: 'freefire', name: '110 ج💎', price: 4000, amount: '110' },
      { id: 'ff-210', gameId: 'freefire', name: '210 ج💎', price: 9000, amount: '210' },
      { id: 'ff-530', gameId: 'freefire', name: '530 ج💎', price: 22000, amount: '530' },
      { id: 'ff-1080', gameId: 'freefire', name: '1080 ج💎', price: 44000, amount: '1080' },
      { id: 'ff-2200', gameId: 'freefire', name: '2200 ج💎', price: 88000, amount: '2200' },
      { id: 'ff-weekly', gameId: 'freefire', name: 'عضوية اسبوعية💎', price: 10000, amount: 'Weekly' },
      { id: 'ff-monthly', gameId: 'freefire', name: 'عضوية شهرية💎', price: 47000, amount: 'Monthly' },
    ]
  }
];

export const PRODUCTS: Record<string, Product[]> = GAMES.reduce((acc, game) => {
  acc[game.id] = game.products;
  return acc;
}, {} as Record<string, Product[]>);
