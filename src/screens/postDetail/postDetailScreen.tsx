import { ActivityIndicator, PanResponder, ScrollView, View } from "react-native";
import { useEffect, useMemo, useRef } from "react";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RouteProp, useRoute } from "@react-navigation/native";
import { observer } from "mobx-react-lite";
import { Post } from "../../components/post/post";
import type { RootStackParamList } from "../../navigation/rootStack/rootStack.types";
import { postDetailStore } from "../../stores/postDetail.store";
import { postsStore } from "../../stores/posts.store";
import { colors } from "../../utils/tokens";
import { styles } from "./postDetail.style";

export const PostDetailScreen = observer(() => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<RouteProp<RootStackParamList, "PostDetail">>();
  const { postId, authorName, authorAvatarUri } = route.params;
  const wasError = useRef(false);
  const isSwiping = useRef(false);
  const isNavigatingBySwipe = useRef(false);

  const currentIndex = useMemo(() => postsStore.posts.findIndex((post) => post.id === postId), [postId, postsStore.posts]);

  useEffect(() => {
    postDetailStore.loadPost(postId, authorName, authorAvatarUri);
  }, [postId, authorName, authorAvatarUri]);

  useEffect(() => {
    if (postDetailStore.isError && !wasError.current) {
      navigation.navigate("ErrorModal");
    }
    wasError.current = postDetailStore.isError;
  }, [navigation, postDetailStore.isError]);

  const openPostByIndex = (index: number) => {
    if (index < 0 || index >= postsStore.posts.length || isNavigatingBySwipe.current) {
      return;
    }

    const nextPost = postsStore.posts[index];
    if (!nextPost || nextPost.id === postId) {
      return;
    }

    isNavigatingBySwipe.current = true;
    navigation.replace("PostDetail", {
      postId: nextPost.id,
      authorName: nextPost.author.displayName,
      authorAvatarUri: nextPost.author.avatarUrl,
    });
    setTimeout(() => {
      isNavigatingBySwipe.current = false;
    }, 220);
  };

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gestureState) => {
        const horizontal = Math.abs(gestureState.dx);
        const vertical = Math.abs(gestureState.dy);
        return horizontal > 16 && horizontal > vertical;
      },
      onPanResponderGrant: () => {
        isSwiping.current = true;
      },
      onPanResponderRelease: (_, gestureState) => {
        isSwiping.current = false;
        if (currentIndex < 0) {
          return;
        }
        if (gestureState.dx <= -70) {
          openPostByIndex(currentIndex + 1);
          return;
        }
        if (gestureState.dx >= 70) {
          openPostByIndex(currentIndex - 1);
        }
      },
      onPanResponderTerminate: () => {
        isSwiping.current = false;
      },
    }),
  ).current;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer} {...panResponder.panHandlers}>
      {postDetailStore.isLoading ? (
        <View style={styles.loaderContainer}>
          <ActivityIndicator color={colors.purple} />
        </View>
      ) : postDetailStore.isError || !postDetailStore.post ? (
        <View style={styles.postContainer}>
          <Post
            authorName={postDetailStore.fallbackAuthorName}
            authorAvatarUri={postDetailStore.fallbackAuthorAvatarUri}
            isError
            onRetry={postDetailStore.retry}
          />
        </View>
      ) : (
        <View style={styles.postContainer}>
          <Post
            authorName={postDetailStore.post.author.displayName}
            authorAvatarUri={postDetailStore.post.author.avatarUrl}
            title={postDetailStore.post.title}
            description={postDetailStore.post.body}
            imageUri={postDetailStore.post.coverUrl}
            likesCount={postDetailStore.post.likesCount}
            commentsCount={postDetailStore.post.commentsCount}
            isFavorite={postDetailStore.post.isLiked}
            tier={postDetailStore.post.tier}
            enableDetailAnimations
          />
        </View>
      )}
    </ScrollView>
  );
});
