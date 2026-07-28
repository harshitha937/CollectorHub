export interface CollectionProduct {
  _id: string;
  title: string;
  image?: string;
  category: string;
  price: number;
}

export interface CollectionItem {
  _id: string;

  product: CollectionProduct;

  collectionType: "Owned" | "Wishlist" | "Selling";

  estimatedValue: number;

  dateAdded: string;

  createdAt: string;

  updatedAt: string;
}