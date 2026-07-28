import api from "../api/axios";
import type { CollectionItem } from "../types/collection";

export interface CollectionResponse {
  success: boolean;
  data: CollectionItem[];
}

export interface CollectionQuery {
  collectionType?: string;
  search?: string;
  category?: string;
  sort?: string;
}

export const getCollection = async (
  params: CollectionQuery = {}
): Promise<CollectionResponse> => {
  const response = await api.get<CollectionResponse>(
    "/collections",
    {
      params,
    }
  );

  return response.data;
};

export const deleteCollectionItem = async (
  id: string
) => {
  return api.delete(`/collections/${id}`);
};

export const moveCollectionItem = async (
  id: string,
  collectionType: string
) => {
  return api.patch(`/collections/${id}`, {
    collectionType,
  });
};
export const addToCollection = async (
  productId:string,
  collectionType:string
)=>{

 const response =
 await api.post(
   "/collections",
   {
    productId,
    collectionType
   }
 );

 return response.data;

};