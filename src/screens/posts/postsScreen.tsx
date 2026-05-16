import { ActivityIndicator, FlatList, View } from "react-native";
import { useEffect, useRef, useState } from "react";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { observer } from "mobx-react-lite";
import { EmptyState } from "../../components/emptyState/emptyState";
import { Post } from "../../components/post/post";
import type { PostItem } from "../../types/post.types";
import type { RootStackParamList } from "../../navigation/rootStack/rootStack.types";
import { postsStore } from "../../stores/posts.store";
import { styles } from "./posts.style";
import { colors } from "../../utils/tokens";

export const PostsScreen = observer(() => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const wasError = useRef(false);
  const [visiblePostIds, setVisiblePostIds] = useState<Record<string, true>>({});
  const onViewableItemsChanged = useRef(({ viewableItems }: { viewableItems: Array<{ item: PostItem | null }> }) => {
    setVisiblePostIds((prev) => {
      const next = { ...prev };
      let changed = false;
      viewableItems.forEach((entry) => {
        const post = entry.item;
        if (post && !next[post.id]) {
          next[post.id] = true;
          changed = true;
        }
      });
      return changed ? next : prev;
    });
  }).current;
  const viewabilityConfig = useRef({
    itemVisiblePercentThreshold: 12,
    minimumViewTime: 40,
  }).current;

  useEffect(() => {
    if (!postsStore.isInitialized && !postsStore.isLoading) {
      postsStore.loadPosts();
    }
  }, []);

  useEffect(() => {
    if (postsStore.isError && !wasError.current) {
      navigation.navigate("ErrorModal");
    }
    wasError.current = postsStore.isError;
  }, [navigation, postsStore.isError]);

  const onOpenPost = (post: PostItem) => {
    navigation.navigate("PostDetail", {
      postId: post.id,
      authorName: post.author.displayName,
      authorAvatarUri: post.author.avatarUrl,
    });
  };

  if (postsStore.isError && postsStore.posts.length === 0) {
    return (
      <View style={styles.errorContainer}>
        <EmptyState text="Не удалось загрузить публикацию" buttonTitle="Повторить" onPress={postsStore.loadPosts} />
      </View>
    );
  }

  return (
    <FlatList
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      data={postsStore.posts}
      keyExtractor={(item) => item.id}
      refreshing={postsStore.isRefreshing && !postsStore.isFetchingNextPage}
      onRefresh={postsStore.refreshPosts}
      onEndReachedThreshold={0.6}
      onEndReached={() => {
        if (postsStore.hasMore && !postsStore.isFetchingNextPage) {
          postsStore.fetchMorePosts();
        }
      }}
      viewabilityConfig={viewabilityConfig}
      onViewableItemsChanged={onViewableItemsChanged}
      ListEmptyComponent={
        postsStore.isLoading ? (
          <View style={styles.loaderContainer}>
            <ActivityIndicator color={colors.purple} />
          </View>
        ) : null
      }
      ListFooterComponent={
        postsStore.isFetchingNextPage ? (
          <View style={styles.footerLoader}>
            <ActivityIndicator color={colors.purple} />
          </View>
        ) : null
      }
      renderItem={({ item, index }) => (
        <Post
          animationIndex={index}
          isVisible={Boolean(visiblePostIds[item.id])}
          authorName={item.author.displayName}
          authorAvatarUri={item.author.avatarUrl}
          title={item.title}
          description={item.preview}
          imageUri={item.coverUrl}
          likesCount={item.likesCount}
          commentsCount={item.commentsCount}
          isFavorite={item.isLiked}
          tier={item.tier}
          onPress={() => onOpenPost(item)}
        />
      )}
    />
  );
});
