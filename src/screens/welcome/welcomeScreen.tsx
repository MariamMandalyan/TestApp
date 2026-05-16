import { useCallback, useEffect, useRef, useState } from "react";
import { Animated, Easing, Pressable, ScrollView, Text, View } from "react-native";
import Svg, { Circle } from "react-native-svg";
import LottieView from "lottie-react-native";
import { pixel } from "../../utils/nativePixel";
import { styles } from "./welcome.style";

const earthAnimation = require("../../assets/Earth.json");

const CARD_COUNT = 3;
/** Right-to-left cascade: right card first (index 2), then middle, then left. */
const SLIDE_DELAY_MS = 95;
const SLIDE_DURATION_MS = 420;

type QuickCard = {
  tag: string;
  title: string;
  icon: "random" | "flag";
  flagEmoji?: string;
};

const QUICK_CARDS: QuickCard[] = [
  { tag: "Random", title: "Connect", icon: "random" },
  { tag: "Last", title: "United States", icon: "flag", flagEmoji: "🇺🇸" },
  { tag: "Recently", title: "Poland", icon: "flag", flagEmoji: "🇵🇱" },
];

const STATUS_DIM = pixel(156);
const STATUS_CENTER = STATUS_DIM / 2;
const ORBIT_R = STATUS_CENTER - 2;

export const WelcomeScreen = () => {
  const [cardsVisible, setCardsVisible] = useState(false);
  const translateX = useRef([new Animated.Value(56), new Animated.Value(56), new Animated.Value(56)]).current;
  const opacity = useRef([new Animated.Value(0), new Animated.Value(0), new Animated.Value(0)]).current;
  const borderPulse = useRef(new Animated.Value(0)).current;
  const orbitSpin = useRef(new Animated.Value(0)).current;

  const revealCards = useCallback(() => {
    if (cardsVisible) return;
    setCardsVisible(true);
  }, [cardsVisible]);

  useEffect(() => {
    if (!cardsVisible) return;
    QUICK_CARDS.forEach((_, i) => {
      translateX[i].setValue(56);
      opacity[i].setValue(0);
    });
    const animations = QUICK_CARDS.map((_, i) => {
      const orderFromRight = CARD_COUNT - 1 - i;
      return Animated.parallel([
        Animated.timing(translateX[i], {
          toValue: 0,
          duration: SLIDE_DURATION_MS,
          delay: orderFromRight * SLIDE_DELAY_MS,
          useNativeDriver: true,
        }),
        Animated.timing(opacity[i], {
          toValue: 1,
          duration: SLIDE_DURATION_MS,
          delay: orderFromRight * SLIDE_DELAY_MS,
          useNativeDriver: true,
        }),
      ]);
    });
    Animated.parallel(animations).start();
  }, [cardsVisible, opacity, translateX]);

  useEffect(() => {
    const pulseLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(borderPulse, {
          toValue: 1,
          duration: 1400,
          useNativeDriver: false,
        }),
        Animated.timing(borderPulse, {
          toValue: 0,
          duration: 1400,
          useNativeDriver: false,
        }),
      ]),
    );
    pulseLoop.start();
    return () => pulseLoop.stop();
  }, [borderPulse]);

  useEffect(() => {
    orbitSpin.setValue(0);
    const spinLoop = Animated.loop(
      Animated.timing(orbitSpin, {
        toValue: 1,
        duration: 14000,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    );
    spinLoop.start();
    return () => spinLoop.stop();
  }, [orbitSpin]);

  const animatedBorderColor = borderPulse.interpolate({
    inputRange: [0, 1],
    outputRange: ["rgba(125, 73, 255, 0.35)", "rgba(210, 185, 255, 0.98)"],
  });

  const animatedShadowOpacity = borderPulse.interpolate({
    inputRange: [0, 1],
    outputRange: [0.15, 0.55],
  });

  const orbitRotate = orbitSpin.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  return (
    <View style={styles.screen}>
      <Text style={styles.logo}>ARGUSVPN</Text>

      <View style={styles.earthWrap}>
        <LottieView
          source={earthAnimation}
          autoPlay
          loop
          style={styles.earthAnimation}
          resizeMode="contain"
          renderMode="SOFTWARE"
          enableMergePathsAndroidForKitKatAndAbove
        />
        <View style={styles.statusWrap}>
          <Animated.View style={[styles.statusOrbit, { transform: [{ rotate: orbitRotate }] }]}>
            <Svg width={STATUS_DIM} height={STATUS_DIM}>
              <Circle
                cx={STATUS_CENTER}
                cy={STATUS_CENTER}
                r={ORBIT_R}
                stroke="rgba(168, 130, 255, 0.85)"
                strokeWidth={2}
                strokeDasharray="18 12"
                strokeLinecap="round"
                fill="none"
              />
            </Svg>
          </Animated.View>
          <Pressable
            onPress={revealCards}
            disabled={cardsVisible}
            style={({ pressed }) => [styles.statusPressable, pressed && !cardsVisible && styles.statusPressablePressed]}
            accessibilityRole="button"
            accessibilityLabel={cardsVisible ? "Not connected" : "Tap to show servers"}
          >
            <Animated.View
              style={[
                styles.statusCircle,
                {
                  borderColor: animatedBorderColor,
                  shadowOpacity: animatedShadowOpacity,
                },
              ]}
            >
              <Text style={styles.statusIcon}>^</Text>
              <Text style={styles.statusText}>Not connected</Text>
            </Animated.View>
          </Pressable>
        </View>
      </View>

      {cardsVisible ? (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.cardsRow}
          style={styles.cardsScroll}
        >
          {QUICK_CARDS.map((card, i) => (
            <Animated.View
              key={card.title}
              style={[
                styles.quickCard,
                { opacity: opacity[i], transform: [{ translateX: translateX[i] }] },
              ]}
            >
              <Text style={styles.quickCardTag}>{card.tag}</Text>
              <View style={styles.quickCardIconWrap}>
                {card.icon === "random" ? (
                  <Text style={styles.quickCardRandomIcon}>↻</Text>
                ) : (
                  <Text style={styles.quickCardFlag}>{card.flagEmoji}</Text>
                )}
              </View>
              <Text style={styles.quickCardTitle} numberOfLines={2}>
                {card.title}
              </Text>
            </Animated.View>
          ))}
        </ScrollView>
      ) : null}

      {!cardsVisible ? <Text style={styles.helperText}>Tap to connect</Text> : null}
    </View>
  );
};
