import { useQuery } from "@tanstack/react-query";
import { getPostById } from "../services/posts.api";

export const usePostDetail = (postId: string) => {
  return useQuery({
    queryKey: ["post-detail", postId],
    queryFn: () => getPostById(postId),
    enabled: Boolean(postId),
  });
};
