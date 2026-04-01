export type Category = 'baju' | 'parfume';

export interface Product {
  id: string;
  name: string;
  category: Category;
  price: number;
  description: string;
  image: string;
}

export interface CartItem extends Product {
  quantity: number;
}