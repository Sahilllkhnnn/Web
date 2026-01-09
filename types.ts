
export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviews: number;
  image: string;
  category: Category;
  description: string;
  isTrending?: boolean;
  isDigital?: boolean;
  isGaming?: boolean;
  features: string[];
}

export type Category = 
  | 'Trending' 
  | 'Gaming' 
  | 'Digital' 
  | 'Smart Gadgets' 
  | 'Home & Utility' 
  | 'Deals' 
  | 'Recent';

export interface CartItem extends Product {
  quantity: number;
}
