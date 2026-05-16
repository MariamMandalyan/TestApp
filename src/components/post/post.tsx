import { useEffect, useRef, useState } from "react";
import { Animated, Image, Pressable, Text, View } from "react-native";
import { Icons } from "../../assets/icons";
import type { PostTier } from "../../types/post.types";
import { EmptyState } from "../emptyState/emptyState";
import { PrimaryButton } from "../primaryButton/primaryButton";
import { PostAuthor } from "../postAuthor/postAuthor";
import { styles } from "./post.style";

type PostProps = {
  animationIndex?: number;
  isVisible?: boolean;
  enableDetailAnimations?: boolean;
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
    animationIndex = 0,
    isVisible = true,
    enableDetailAnimations = false,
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
  const cardOpacity = useState(() => new Animated.Value(0))[0];
  const cardTranslateY = useState(() => new Animated.Value(72))[0];
  const cardScale = useState(() => new Animated.Value(0.94))[0];
  const likeScale = useRef(new Animated.Value(1)).current;
  const showMoreScale = useRef(new Animated.Value(1)).current;
  const expandProgress = useRef(new Animated.Value(0)).current;
  const hasPlayedEntry = useRef(false);
  const imageOpacity = useRef(new Animated.Value(enableDetailAnimations ? 0 : 1)).current;
  const imageScale = useRef(new Animated.Value(enableDetailAnimations ? 0.92 : 1)).current;
  const textOpacity = useRef(new Animated.Value(1)).current;
  const textTranslateX = useRef(new Animated.Value(0)).current;
  const actionsOpacity = useRef(new Animated.Value(1)).current;
  const actionsTranslateY = useRef(new Animated.Value(0)).current;
  const hasPlayedDetailEntry = useRef(false);

  useEffect(() => {
    setLiked(isFavorite);
    setLikes(likesCount);
  }, [isFavorite, likesCount]);

  useEffect(() => {
    setMoreLines(false);
    setIsDescriptionExpanded(false);
    expandProgress.setValue(0);
  }, [description]);

  useEffect(() => {
    if (!isVisible || hasPlayedEntry.current) {
      return;
    }
    hasPlayedEntry.current = true;
    const delay = Math.min(animationIndex * 24, 72);
    Animated.parallel([
      Animated.timing(cardOpacity, {
        toValue: 1,
        duration: 240,
        delay,
        useNativeDriver: true,
      }),
      Animated.timing(cardTranslateY, {
        toValue: 0,
        duration: 260,
        delay,
        useNativeDriver: true,
      }),
      Animated.timing(cardScale, {
        toValue: 1,
        duration: 260,
        delay,
        useNativeDriver: true,
      }),
    ]).start();
  }, [animationIndex, cardOpacity, cardScale, cardTranslateY, isVisible]);

  useEffect(() => {
    if (!enableDetailAnimations) {
      hasPlayedDetailEntry.current = false;
      imageOpacity.setValue(1);
      imageScale.setValue(1);
      textOpacity.setValue(1);
      textTranslateX.setValue(0);
      actionsOpacity.setValue(1);
      actionsTranslateY.setValue(0);
      return;
    }

    if (hasPlayedDetailEntry.current) {
      return;
    }
    hasPlayedDetailEntry.current = true;

    imageOpacity.stopAnimation();
    imageScale.stopAnimation();

    imageOpacity.setValue(0);
    imageScale.setValue(0.92);
    textOpacity.setValue(1);
    textTranslateX.setValue(0);
    actionsOpacity.setValue(1);
    actionsTranslateY.setValue(0);

    Animated.parallel([
      Animated.timing(imageOpacity, { toValue: 1, duration: 280, useNativeDriver: true }),
      Animated.spring(imageScale, { toValue: 1, speed: 22, bounciness: 4, useNativeDriver: true }),
    ]).start();
  }, [actionsOpacity, actionsTranslateY, enableDetailAnimations, imageOpacity, imageScale, textOpacity, textTranslateX]);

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

    likeScale.setValue(0.86);
    Animated.sequence([
      Animated.spring(likeScale, {
        toValue: 1.14,
        speed: 20,
        bounciness: 12,
        useNativeDriver: true,
      }),
      Animated.spring(likeScale, {
        toValue: 1,
        speed: 22,
        bounciness: 8,
        useNativeDriver: true,
      }),
    ]).start();
  };

  if (isError) {
    return (
      <Animated.View style={[styles.card, { opacity: cardOpacity, transform: [{ translateY: cardTranslateY }] }]}>
        <View style={styles.authorContainer}>
          <PostAuthor name={authorName} avatarUri={authorAvatarUri} />
        </View>
        <View style={styles.emptyStateContainer}>
          <EmptyState
            text="Не удалось загрузить публикацию"
            buttonTitle="Повторить"
            onPress={onRetry} />
        </View>
      </Animated.View>
    );
  }

  const animatePressIn = () => {
    Animated.spring(cardScale, {
      toValue: 0.985,
      speed: 28,
      bounciness: 0,
      useNativeDriver: true,
    }).start();
  };

  const animatePressOut = () => {
    Animated.spring(cardScale, {
      toValue: 1,
      speed: 22,
      bounciness: 5,
      useNativeDriver: true,
    }).start();
  };

  const onShowMorePress = () => {
    if (isDescriptionExpanded) {
      return;
    }
    setIsDescriptionExpanded(true);
    showMoreScale.setValue(0.92);
    Animated.parallel([
      Animated.spring(showMoreScale, {
        toValue: 1,
        speed: 24,
        bounciness: 7,
        useNativeDriver: true,
      }),
      Animated.timing(expandProgress, {
        toValue: 1,
        duration: 260,
        useNativeDriver: true,
      }),
    ]).start();
  };

  return (
    <Animated.View
      style={[
        styles.card,
        {
          opacity: cardOpacity,
          transform: [{ translateY: cardTranslateY }, { scale: cardScale }],
        },
      ]}
    >
      <Pressable onPress={onPress} disabled={!onPress} onPressIn={animatePressIn} onPressOut={animatePressOut}>
        <View style={styles.authorContainer}>
          <PostAuthor name={authorName} avatarUri={authorAvatarUri} />
        </View>
        <Animated.View style={[styles.coverContainer, { opacity: imageOpacity, transform: [{ scale: imageScale }] }]}>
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
        </Animated.View>
        <Animated.View style={[styles.content, { opacity: textOpacity, transform: [{ translateX: textTranslateX }] }]}>
          {isPaid ? (
            <View style={styles.paidPlaceholderContainer}>
              <View style={styles.paidPlaceholderShort} />
              <View style={styles.paidPlaceholderLong} />
            </View>
          ) : (
            <>
              <Text style={styles.title}>{title}</Text>
              <View style={styles.descriptionWrapper}>
                <Animated.Text
                  style={[
                    styles.description,
                    isDescriptionExpanded && {
                      opacity: expandProgress.interpolate({
                        inputRange: [0, 1],
                        outputRange: [0.75, 1],
                      }),
                      transform: [
                        {
                          translateY: expandProgress.interpolate({
                            inputRange: [0, 1],
                            outputRange: [6, 0],
                          }),
                        },
                      ],
                    },
                  ]}
                  numberOfLines={isDescriptionExpanded ? undefined : 2}
                >
                  {description}
                </Animated.Text>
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
                  <Animated.View style={[styles.showMoreButton, { transform: [{ scale: showMoreScale }] }]}>
                    <Pressable onPress={onShowMorePress}>
                      <Text style={styles.showMoreText}>Показать еще</Text>
                    </Pressable>
                  </Animated.View>
                )}
              </View>
            </>
          )}
        </Animated.View>
      </Pressable>
      {!isPaid && (
        <Animated.View
          style={[
            styles.content,
            styles.statsSection,
            { opacity: actionsOpacity, transform: [{ translateY: actionsTranslateY }] },
          ]}
        >
          <View style={styles.statsRow}>
            <Animated.View style={{ transform: [{ scale: likeScale }] }}>
              <Pressable
                style={[styles.pill, liked && styles.favoritePillActive]}
                onPress={onFavoritePress}
                hitSlop={8}
              >
                {liked ? <Icons.FavoriteActive /> : <Icons.Favorite />}
                <Text style={[styles.statText, liked && styles.favoriteText]}>{likes}</Text>
              </Pressable>
            </Animated.View>
            <View style={styles.pill}>
              <Icons.Comment />
              <Text style={styles.statText}>{commentsCount}</Text>
            </View>
          </View>
        </Animated.View>
      )}
    </Animated.View>
  );
};
