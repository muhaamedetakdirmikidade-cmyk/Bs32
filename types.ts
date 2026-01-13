
export interface Product {
  id: string;
  name: string;
  category: 'Men' | 'Women';
  price: number;
  image: string;
  description: string;
  tag: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface StylistMessage {
  role: 'user' | 'model';
  text: string;
  image?: string;
}
