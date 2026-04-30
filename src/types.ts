export interface Game {
  id: string;
  name: string;
  nameAr: string;
  shortName: string;
  color: string;
  imageUrl: string;
  description: string;
  category: string;
  products: Product[];
}

export interface Product {
  id: string;
  gameId: string;
  name: string;
  price: number;
  amount: string;
}

export interface UserProfile {
  userId: string;
  email: string;
  displayName: string;
  phoneNumber?: string;
  isPhoneVerified?: boolean;
  walletBalance: number;
  createdAt: string;
}

export interface AppOrder {
  id: string;
  userId: string;
  productId: string;
  gameId: string;
  playerTag: string;
  price: number;
  status: 'pending' | 'completed' | 'failed';
  createdAt: string;
}

export interface Transaction {
  id: string;
  userId: string;
  amount: number;
  type: 'deposit' | 'purchase';
  status: 'pending' | 'completed' | 'failed';
  createdAt: string;
}
