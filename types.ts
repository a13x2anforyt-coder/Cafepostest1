export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  description?: string;
  unit?: string;
  status?: 'In Stock' | 'Sold Out';
}

export interface CartItem extends Product {
  quantity: number;
}

export enum Category {
  DRINK = 'Drink',
  BAKERY = 'Bakery',
  DESSERT = 'Dessert',
  OTHER = 'Other'
}

export interface UserProfile {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
}