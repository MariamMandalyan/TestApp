import { makeAutoObservable, runInAction } from "mobx";
import { getPosts } from "../services/posts.api";
import type { PostItem } from "../types/post.types";

class PostsStore {
  posts: PostItem[] = [];
  isLoading = false;
  isRefreshing = false;
  isFetchingNextPage = false;
  isError = false;
  isInitialized = false;
  nextCursor?: string;
  hasMore = true;

  constructor() {
    makeAutoObservable(this, {}, { autoBind: true });
  }

  async loadPosts() {
    this.isLoading = true;
    this.isError = false;

    try {
      const page = await getPosts();
      runInAction(() => {
        this.posts = page.posts;
        this.nextCursor = page.nextCursor ?? undefined;
        this.hasMore = page.hasMore;
        this.isInitialized = true;
      });
    } catch {
      runInAction(() => {
        this.isError = true;
      });
    } finally {
      runInAction(() => {
        this.isLoading = false;
      });
    }
  }

  async refreshPosts() {
    this.isRefreshing = true;
    this.isError = false;

    try {
      const page = await getPosts();
      runInAction(() => {
        this.posts = page.posts;
        this.nextCursor = page.nextCursor ?? undefined;
        this.hasMore = page.hasMore;
      });
    } catch {
      runInAction(() => {
        this.isError = true;
      });
    } finally {
      runInAction(() => {
        this.isRefreshing = false;
      });
    }
  }

  async fetchMorePosts() {
    if (!this.hasMore || this.isFetchingNextPage || this.isLoading) {
      return;
    }

    this.isFetchingNextPage = true;
    this.isError = false;

    try {
      const page = await getPosts({ cursor: this.nextCursor });
      runInAction(() => {
        this.posts = [...this.posts, ...page.posts];
        this.nextCursor = page.nextCursor ?? undefined;
        this.hasMore = page.hasMore;
      });
    } catch {
      runInAction(() => {
        this.isError = true;
      });
    } finally {
      runInAction(() => {
        this.isFetchingNextPage = false;
      });
    }
  }
}

export const postsStore = new PostsStore();
