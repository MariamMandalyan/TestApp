export type RootStackParamList = {
  Welcome: undefined;
  Login: undefined;
  Registration: undefined;
  Posts: undefined;
  PostDetail: {
    postId: string;
    authorName: string;
    authorAvatarUri?: string;
  };
  ErrorModal: undefined;
};
