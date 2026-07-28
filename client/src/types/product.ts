export interface Product {
  _id: string;
  title: string;
  description?: string;
  image?: string;
  category: string;
  condition: string;
  price: number;
  seller: string;
  location: string;
  createdAt: string;
  updatedAt: string;
}