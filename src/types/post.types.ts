export type PostTier = "free" | "paid";

export type Author = {
  id: string;
  username: string;
  displayName: string;
  avatarUrl: string;
  bio: string;
  subscribersCount: number;
  isVerified: boolean;
};

export type PostItem = {
  id: string;
  author: Author;
  title: string;
  body: string;
  preview: string;
  coverUrl: string;
  likesCount: number;
  commentsCount: number;
  isLiked: boolean;
  tier: PostTier;
  createdAt: string;
};

export type PostsResponse = {
  ok: boolean;
  data: {
    posts: PostItem[];
    nextCursor: string | null;
    hasMore: boolean;
  };
};

export type PostDetailResponse = {
  ok: boolean;
  data: {
    post: PostItem;
  };
};
