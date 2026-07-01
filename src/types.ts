export type View =
  | "menu"
  | "product-detail"
  | "cart"
  | "orders"
  | "profile"
  | "addresses";

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: "Coffee" | "Tea" | "Pastries" | "Specials";
  imageUrl: string;
  rating?: number;
  reviews?: number;
  options: {
    size?: string[];
    milk?: string[];
    temperature?: string[];
  };
}

export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
  selections: {
    size?: string;
    milk?: string;
    temperature?: string;
  };
  totalPrice: number;
}

export interface Address {
  id: string;
  buildingNumber: string;
  level: string;
  extraInfo: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: "Pending" | "Preparing" | "Ready" | "Completed";
  date: string;
  address?: Address;
  rating?: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
}
