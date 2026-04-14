import { useEffect, useState } from "react";
import { Image, Pressable, Text, View } from "react-native";
import { Icons } from "../../assets/icons";
import type { PostTier } from "../../types/post.types";
import { EmptyState } from "../emptyState/emptyState";
import { PrimaryButton } from "../primaryButton/primaryButton";
import { PostAuthor } from "../postAuthor/postAuthor";
import { styles } from "./post.style";

type PostProps = {
  authorName: string;
  authorAvatarUri?: string;
  title?: string;
  description?: string;
  imageUri?: string;
  likesCount?: number;
  commentsCount?: number;
  isFavorite?: boolean;
  tier?: PostTier;
  onPress?: () => void;
  isError?: boolean;
  onRetry?: () => void;
};

export const Post = (props: PostProps) => {
  const {
    authorName,
    authorAvatarUri,
    title = "",
    description = "",
    imageUri = "",
    likesCount = 0,
    commentsCount = 0,
    isFavorite = false,
    tier = "free",
    onPress,
    isError = false,
    onRetry,
  } = props
  const [liked, setLiked] = useState(isFavorite);
  const [likes, setLikes] = useState(likesCount);
  const [moreLines, setMoreLines] = useState(false);
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);

  useEffect(() => {
    setLiked(isFavorite);
    setLikes(likesCount);
  }, [isFavorite, likesCount]);

  useEffect(() => {
    setMoreLines(false);
    setIsDescriptionExpanded(false);
  }, [description]);

  const isPaid = tier === "paid";

  const onFavoritePress = () => {
    setLiked((was) => {
      if (was) {
        setLikes((n) => Math.max(0, n - 1));
      } else {
        setLikes((n) => n + 1);
      }
      return !was;
    });
  };

  if (isError) {
    return (
      <View style={styles.card}>
        <View style={styles.authorContainer}>
          <PostAuthor name={authorName} avatarUri={authorAvatarUri} />
        </View>
        <View style={styles.emptyStateContainer}>
          <EmptyState
            text="Не удалось загрузить публикацию"
            buttonTitle="Повторить"
            onPress={onRetry} />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.card}>
      <Pressable onPress={onPress} disabled={!onPress}>
        <View style={styles.authorContainer}>
          <PostAuthor name={authorName} avatarUri={authorAvatarUri} />
        </View>
        <View style={styles.coverContainer}>
          <Image source={{ uri: imageUri }} style={styles.cover} blurRadius={isPaid ? 14 : 0} />
          {isPaid && (
            <View style={styles.paidOverlay}>
              <View style={styles.paidIconBox}>
                <View style={styles.paidIconCircle}>
                  <Text style={styles.paidIconText}>$</Text>
                </View>
              </View>
              <Text style={styles.paidOverlayText}>
                Контент скрыт пользователем.{"\n"}Доступ откроется после доната
              </Text>
              <View style={styles.paidButtonContainer}>
                <PrimaryButton title="Отправить донат" />
              </View>
            </View>
          )}
        </View>
        <View style={styles.content}>
          {isPaid ? (
            <View style={styles.paidPlaceholderContainer}>
              <View style={styles.paidPlaceholderShort} />
              <View style={styles.paidPlaceholderLong} />
            </View>
          ) : (
            <>
              <Text style={styles.title}>{title}</Text>
              <View style={styles.descriptionWrapper}>
                <Text style={styles.description} numberOfLines={isDescriptionExpanded ? undefined : 2}>
                  {description}
                </Text>
                <Text
                  style={styles.hiddenMeasureText}
                  onTextLayout={(e) => {
                    if (e.nativeEvent.lines.length > 2) {
                      setMoreLines(true);
                    }
                  }}
                >
                  {description}
                </Text>
                {moreLines && !isDescriptionExpanded && (
                  <Pressable style={styles.showMoreButton} onPress={() => setIsDescriptionExpanded(true)}>
                    <Text style={styles.showMoreText}>Показать еще</Text>
                  </Pressable>
                )}
              </View>
            </>
          )}
        </View>
      </Pressable>
      {!isPaid && (
        <View style={[styles.content, styles.statsSection]}>
          <View style={styles.statsRow}>
            <Pressable
              style={[styles.pill, liked && styles.favoritePillActive]}
              onPress={onFavoritePress}
              hitSlop={8}
            >
              {liked ? <Icons.FavoriteActive /> : <Icons.Favorite />}
              <Text style={[styles.statText, liked && styles.favoriteText]}>{likes}</Text>
            </Pressable>
            <View style={styles.pill}>
              <Icons.Comment />
              <Text style={styles.statText}>{commentsCount}</Text>
            </View>
          </View>
        </View>
      )}
    </View>
  );
};
