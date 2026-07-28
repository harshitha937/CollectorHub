import api from "../api/axios";
import type { Post } from "../types/post";

export interface PostResponse {
  success: boolean;
  count: number;
  data: Post[];
}

export const getPosts = async (params = {}) => {
  const response = await api.get<PostResponse>(
    "/posts",
    {
      params,
    }
  );

  return response.data;
};
export const getPostById = async(
 id:string
)=>{

const response =
await api.get(`/posts/${id}`);


return response.data;

};