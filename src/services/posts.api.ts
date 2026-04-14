import { api } from "./api";
import type { PostDetailResponse, PostsResponse } from "../types/post.types";

type GetPostsParams = {
  cursor?: string;
  limit?: number;
};

export const getPosts = async ({ cursor, limit = 10 }: GetPostsParams = {}) => {
  const { data } = await api.get<PostsResponse>("/posts", {
    params: {
      limit,
      cursor,
    },
  });
  return data.data;
};

export const getPostById = async (postId: string) => {
  const { data } = await api.get<PostDetailResponse>(`/posts/${postId}`);
  return data.data.post;
};
