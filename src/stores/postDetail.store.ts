import { makeAutoObservable, runInAction } from "mobx";
import { getPostById } from "../services/posts.api";
import type { PostItem } from "../types/post.types";

class PostDetailStore {
  post: PostItem | null = null;
  isLoading = false;
  isError = false;
  postId = "";
  fallbackAuthorName = "";
  fallbackAuthorAvatarUri?: string;

  constructor() {
    makeAutoObservable(this, {}, { autoBind: true });
  }

  async loadPost(postId: string, authorName: string, authorAvatarUri?: string) {
    this.postId = postId;
    this.fallbackAuthorName = authorName;
    this.fallbackAuthorAvatarUri = authorAvatarUri;
    this.isLoading = true;
    this.isError = false;

    try {
      const post = await getPostById(postId);
      runInAction(() => {
        this.post = post;
      });
    } catch {
      runInAction(() => {
        this.post = null;
        this.isError = true;
      });
    } finally {
      runInAction(() => {
        this.isLoading = false;
      });
    }
  }

  async retry() {
    if (!this.postId) {
      return;
    }

    await this.loadPost(this.postId, this.fallbackAuthorName, this.fallbackAuthorAvatarUri);
  }
}

export const postDetailStore = new PostDetailStore();
