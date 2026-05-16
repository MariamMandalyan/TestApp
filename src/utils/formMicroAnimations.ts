import { Animated, Easing } from "react-native";

export function runInputFocusScale(target: Animated.Value, focused: boolean) {
  Animated.spring(target, {
    toValue: focused ? 1.012 : 1,
    friction: 8,
    tension: 220,
    useNativeDriver: true,
  }).start();
}

/** Короткий «пульс» при наборе; умножается с анимацией фокуса. */
export function runInputNudge(target: Animated.Value) {
  Animated.sequence([
    Animated.timing(target, { toValue: 1.006, duration: 50, useNativeDriver: true }),
    Animated.spring(target, { toValue: 1, friction: 9, tension: 260, useNativeDriver: true }),
  ]).start();
}

export function runButtonPressScale(target: Animated.Value, pressed: boolean) {
  Animated.spring(target, {
    toValue: pressed ? 0.96 : 1,
    speed: 32,
    bounciness: 4,
    useNativeDriver: true,
  }).start();
}

export function runCheckboxPop(target: Animated.Value) {
  Animated.sequence([
    Animated.spring(target, { toValue: 1.12, speed: 42, bounciness: 6, useNativeDriver: true }),
    Animated.spring(target, { toValue: 1, friction: 7, tension: 200, useNativeDriver: true }),
  ]).start();
}

/** Тряска при нажатии на неактивную кнопку и т.п. */
export function runHorizontalShake(translateX: Animated.Value) {
  translateX.setValue(0);
  Animated.sequence([
    Animated.timing(translateX, { toValue: 9, duration: 36, useNativeDriver: true }),
    Animated.timing(translateX, { toValue: -9, duration: 36, useNativeDriver: true }),
    Animated.timing(translateX, { toValue: 5, duration: 32, useNativeDriver: true }),
    Animated.timing(translateX, { toValue: 0, duration: 32, useNativeDriver: true }),
  ]).start();
}

export function runLinkTapScale(scale: Animated.Value) {
  Animated.sequence([
    Animated.spring(scale, { toValue: 0.94, speed: 38, useNativeDriver: true }),
    Animated.spring(scale, { toValue: 1, friction: 6, tension: 200, useNativeDriver: true }),
  ]).start();
}

/** Лёгкий «пульс» масштаба логотипа после появления экрана. */
export function startBrandBreathing(scale: Animated.Value): () => void {
  scale.setValue(1);
  const loop = Animated.loop(
    Animated.sequence([
      Animated.timing(scale, {
        toValue: 1.02,
        duration: 2600,
        easing: Easing.inOut(Easing.sin),
        useNativeDriver: true,
      }),
      Animated.timing(scale, {
        toValue: 1,
        duration: 2600,
        easing: Easing.inOut(Easing.sin),
        useNativeDriver: true,
      }),
    ]),
  );
  loop.start();
  return () => loop.stop();
}

/** Лёгкое мерцание прозрачности (подзаголовок и т.д.). */
export function startSubtitlePulse(opacity: Animated.Value, min = 0.86, max = 1): () => void {
  opacity.setValue(max);
  const loop = Animated.loop(
    Animated.sequence([
      Animated.timing(opacity, {
        toValue: min,
        duration: 2200,
        easing: Easing.inOut(Easing.quad),
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: max,
        duration: 2200,
        easing: Easing.inOut(Easing.quad),
        useNativeDriver: true,
      }),
    ]),
  );
  loop.start();
  return () => loop.stop();
}

/** Мягкий пульс яркости акцентной полоски (opacity поверх цвета). */
export function startAccentLinePulse(opacity: Animated.Value): () => void {
  opacity.setValue(1);
  const loop = Animated.loop(
    Animated.sequence([
      Animated.timing(opacity, { toValue: 0.55, duration: 1800, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
      Animated.timing(opacity, { toValue: 1, duration: 1800, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
    ]),
  );
  loop.start();
  return () => loop.stop();
}
