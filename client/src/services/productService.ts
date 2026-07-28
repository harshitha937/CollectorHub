import api from "../api/axios";
import type { Product } from "../types/product";

export interface ProductResponse {
  success: boolean;
  count: number;
  data: Product[];
}

export interface ProductQuery {
  search?: string;
  category?: string;
  condition?: string;
  sort?: string;
}

export const getProducts = async (
  params: ProductQuery = {}
): Promise<ProductResponse> => {
  const response = await api.get<ProductResponse>("/products", {
    params,
  });

  return response.data;
};

export const getProductById = async (id: string) => {
  const response = await api.get(`/products/${id}`);

  return response.data;
};