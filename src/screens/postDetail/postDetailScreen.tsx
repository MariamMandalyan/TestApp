import { ActivityIndicator, ScrollView, View } from "react-native";
import { useEffect, useRef } from "react";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RouteProp, useRoute } from "@react-navigation/native";
import { observer } from "mobx-react-lite";
import { Post } from "../../components/post/post";
import type { RootStackParamList } from "../../navigation/rootStack/rootStack.types";
import { postDetailStore } from "../../stores/postDetail.store";
import { colors } from "../../utils/tokens";
import { styles } from "./postDetail.style";

export const PostDetailScreen = observer(() => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<RouteProp<RootStackParamList, "PostDetail">>();
  const { postId, authorName, authorAvatarUri } = route.params;
  const wasError = useRef(false);

  useEffect(() => {
    postDetailStore.loadPost(postId, authorName, authorAvatarUri);
  }, [postId, authorName, authorAvatarUri]);

  useEffect(() => {
    if (postDetailStore.isError && !wasError.current) {
      navigation.navigate("ErrorModal");
    }
    wasError.current = postDetailStore.isError;
  }, [navigation, postDetailStore.isError]);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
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
          />
        </View>
      )}
    </ScrollView>
  );
});
