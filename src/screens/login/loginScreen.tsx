import { useEffect, useMemo, useRef, useState } from "react";
import { Animated, Easing, KeyboardAvoidingView, Platform, Pressable, Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Button, TextInput } from "react-native-paper";
import LottieView from "lottie-react-native";
import type { RootStackParamList } from "../../navigation/rootStack/rootStack.types";
import { styles } from "./login.style";
import {
  runButtonPressScale,
  runHorizontalShake,
  runInputFocusScale,
  runInputNudge,
  runLinkTapScale,
  startAccentLinePulse,
  startBrandBreathing,
  startSubtitlePulse,
} from "../../utils/formMicroAnimations";

export const LoginScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [email, setEmail] = useState("joedoe75@mail.com");
  const [password, setPassword] = useState("password123");
  const [isLoading, setIsLoading] = useState(false);
  const loginTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isDisabled = email.trim().length === 0 || password.trim().length === 0;

  const brandOpacity = useRef(new Animated.Value(0)).current;
  const brandTranslateY = useRef(new Animated.Value(12)).current;
  const formOpacity = useRef(new Animated.Value(0)).current;
  const formTranslateY = useRef(new Animated.Value(22)).current;
  const formScale = useRef(new Animated.Value(0.94)).current;

  const headOpacity = useRef(new Animated.Value(0)).current;
  const headTranslateY = useRef(new Animated.Value(10)).current;
  const accentScaleX = useRef(new Animated.Value(0)).current;

  const fieldsOpacity = useRef(new Animated.Value(0)).current;
  const fieldsTranslateY = useRef(new Animated.Value(14)).current;

  const ctaOpacity = useRef(new Animated.Value(0)).current;
  const ctaTranslateY = useRef(new Animated.Value(12)).current;

  const footOpacity = useRef(new Animated.Value(0)).current;
  const footTranslateY = useRef(new Animated.Value(8)).current;

  const glowPulse = useRef(new Animated.Value(0)).current;
  const glowPulseB = useRef(new Animated.Value(0)).current;

  const overlayOpacity = useRef(new Animated.Value(0)).current;
  const lottieScale = useRef(new Animated.Value(0.88)).current;

  const emailFocusS = useRef(new Animated.Value(1)).current;
  const emailNudgeS = useRef(new Animated.Value(1)).current;
  const passwordFocusS = useRef(new Animated.Value(1)).current;
  const passwordNudgeS = useRef(new Animated.Value(1)).current;
  const emailScale = useMemo(() => Animated.multiply(emailFocusS, emailNudgeS), [emailFocusS, emailNudgeS]);
  const passwordScale = useMemo(() => Animated.multiply(passwordFocusS, passwordNudgeS), [passwordFocusS, passwordNudgeS]);
  const loginBtnScale = useRef(new Animated.Value(1)).current;
  const brandBreathScale = useRef(new Animated.Value(1)).current;
  const subtitlePulseOpacity = useRef(new Animated.Value(1)).current;
  const accentLinePulseOpacity = useRef(new Animated.Value(1)).current;
  const ctaShakeX = useRef(new Animated.Value(0)).current;
  const regLinkScale = useRef(new Animated.Value(1)).current;
  const ambientStopsRef = useRef<Array<() => void>>([]);

  useEffect(() => {
    const glowLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(glowPulse, {
          toValue: 1,
          duration: 3400,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(glowPulse, {
          toValue: 0,
          duration: 3400,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ]),
    );
    const glowLoopB = Animated.loop(
      Animated.sequence([
        Animated.timing(glowPulseB, {
          toValue: 1,
          duration: 4200,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(glowPulseB, {
          toValue: 0,
          duration: 4200,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ]),
    );
    glowLoop.start();
    glowLoopB.start();
    return () => {
      glowLoop.stop();
      glowLoopB.stop();
    };
  }, [glowPulse, glowPulseB]);

  useEffect(() => {
    const block = (opacity: Animated.Value, translateY: Animated.Value, delay: number) =>
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 420,
          delay,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(translateY, {
          toValue: 0,
          duration: 420,
          delay,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ]);

    Animated.parallel([
      Animated.parallel([
        Animated.timing(brandOpacity, { toValue: 1, duration: 420, useNativeDriver: true }),
        Animated.timing(brandTranslateY, { toValue: 0, duration: 420, useNativeDriver: true }),
      ]),
      Animated.parallel([
        Animated.timing(formOpacity, { toValue: 1, duration: 520, delay: 80, useNativeDriver: true }),
        Animated.timing(formTranslateY, { toValue: 0, duration: 520, delay: 80, useNativeDriver: true }),
        Animated.spring(formScale, {
          toValue: 1,
          friction: 7,
          tension: 68,
          delay: 80,
          useNativeDriver: true,
        }),
      ]),
    ]).start(() => {
      Animated.stagger(72, [
        Animated.parallel([
          block(headOpacity, headTranslateY, 0),
          Animated.timing(accentScaleX, {
            toValue: 1,
            duration: 520,
            delay: 120,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: true,
          }),
        ]),
        block(fieldsOpacity, fieldsTranslateY, 0),
        block(ctaOpacity, ctaTranslateY, 0),
        block(footOpacity, footTranslateY, 0),
      ]).start(() => {
        ambientStopsRef.current.forEach((fn) => fn());
        ambientStopsRef.current = [
          startBrandBreathing(brandBreathScale),
          startSubtitlePulse(subtitlePulseOpacity),
          startAccentLinePulse(accentLinePulseOpacity),
        ];
      });
    });
  }, [
    accentScaleX,
    brandOpacity,
    brandTranslateY,
    ctaOpacity,
    ctaTranslateY,
    fieldsOpacity,
    fieldsTranslateY,
    footOpacity,
    footTranslateY,
    formOpacity,
    formScale,
    formTranslateY,
    headOpacity,
    headTranslateY,
  ]);

  useEffect(() => {
    return () => {
      ambientStopsRef.current.forEach((fn) => fn());
      ambientStopsRef.current = [];
    };
  }, []);

  useEffect(() => {
    if (isLoading) {
      overlayOpacity.setValue(0);
      lottieScale.setValue(0.88);
      Animated.parallel([
        Animated.timing(overlayOpacity, { toValue: 1, duration: 240, useNativeDriver: true }),
        Animated.spring(lottieScale, { toValue: 1, friction: 8, tension: 100, useNativeDriver: true }),
      ]).start();
    }
  }, [isLoading, lottieScale, overlayOpacity]);

  useEffect(() => {
    return () => {
      if (loginTimeoutRef.current) {
        clearTimeout(loginTimeoutRef.current);
      }
    };
  }, []);

  const onLogin = () => {
    if (isLoading) {
      return;
    }
    setIsLoading(true);
  };

  const topGlowScale = glowPulse.interpolate({ inputRange: [0, 1], outputRange: [1, 1.12] });
  const topGlowOpacity = glowPulse.interpolate({ inputRange: [0, 1], outputRange: [0.55, 1] });
  const botGlowScale = glowPulseB.interpolate({ inputRange: [0, 1], outputRange: [1, 1.1] });
  const botGlowOpacity = glowPulseB.interpolate({ inputRange: [0, 1], outputRange: [0.6, 1] });

  return (
    <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={styles.container}>
      <Animated.View
        style={[
          styles.glowTop,
          {
            opacity: topGlowOpacity,
            transform: [{ scale: topGlowScale }],
          },
        ]}
      />
      <Animated.View
        style={[
          styles.glowBottom,
          {
            opacity: botGlowOpacity,
            transform: [{ scale: botGlowScale }],
          },
        ]}
      />
      <Animated.Text
        style={[
          styles.brand,
          {
            opacity: brandOpacity,
            transform: [{ translateY: brandTranslateY }, { scale: brandBreathScale }],
          },
        ]}
      >
        SmartNest
      </Animated.Text>
      <Animated.View
        style={[
          styles.form,
          {
            opacity: formOpacity,
            transform: [{ translateY: formTranslateY }, { scale: formScale }],
          },
        ]}
      >
        <Animated.View style={{ opacity: headOpacity, transform: [{ translateY: headTranslateY }] }}>
          <Text style={styles.title}>Welcome back</Text>
          <Animated.Text style={[styles.subtitle, { opacity: subtitlePulseOpacity }]}>Control everything in one place</Animated.Text>
          <Animated.View
            style={[
              styles.titleAccentLine,
              { transform: [{ scaleX: accentScaleX }], opacity: accentLinePulseOpacity },
            ]}
          />
        </Animated.View>

        <Animated.View style={{ opacity: fieldsOpacity, transform: [{ translateY: fieldsTranslateY }] }}>
          <Text style={styles.label}>Email</Text>
          <Animated.View style={{ transform: [{ scale: emailScale }] }}>
            <TextInput
              mode="outlined"
              style={styles.input}
              outlineStyle={styles.inputOutline}
              contentStyle={styles.inputContent}
              placeholder="joedoe75@mail.com"
              value={email}
              onChangeText={(t) => {
                setEmail(t);
                runInputNudge(emailNudgeS);
              }}
              onFocus={() => runInputFocusScale(emailFocusS, true)}
              onBlur={() => {
                runInputFocusScale(emailFocusS, false);
                emailNudgeS.setValue(1);
              }}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />
          </Animated.View>
          <Text style={styles.label}>Password</Text>
          <Animated.View style={{ transform: [{ scale: passwordScale }] }}>
            <TextInput
              mode="outlined"
              style={styles.input}
              outlineStyle={styles.inputOutline}
              contentStyle={styles.inputContent}
              placeholder="password"
              value={password}
              secureTextEntry
              onChangeText={(t) => {
                setPassword(t);
                runInputNudge(passwordNudgeS);
              }}
              onFocus={() => runInputFocusScale(passwordFocusS, true)}
              onBlur={() => {
                runInputFocusScale(passwordFocusS, false);
                passwordNudgeS.setValue(1);
              }}
              autoCapitalize="none"
              autoCorrect={false}
              right={<TextInput.Icon icon="eye" />}
            />
          </Animated.View>
        </Animated.View>

        <Animated.View style={{ opacity: ctaOpacity, transform: [{ translateY: ctaTranslateY }] }}>
          <View style={styles.buttonContainer}>
            <Animated.View style={{ transform: [{ translateX: ctaShakeX }] }}>
              <Pressable
                onPress={() => {
                  if (isDisabled || isLoading) {
                    runHorizontalShake(ctaShakeX);
                    return;
                  }
                  onLogin();
                }}
                onPressIn={() => {
                  if (isDisabled || isLoading) {
                    runHorizontalShake(ctaShakeX);
                    return;
                  }
                  runButtonPressScale(loginBtnScale, true);
                }}
                onPressOut={() => {
                  if (!isDisabled && !isLoading) {
                    runButtonPressScale(loginBtnScale, false);
                  }
                }}
              >
                <Animated.View style={{ transform: [{ scale: loginBtnScale }] }}>
                  <Button
                    mode="contained"
                    disabled={isDisabled || isLoading}
                    pointerEvents="none"
                    style={styles.button}
                    contentStyle={styles.buttonContent}
                    labelStyle={styles.buttonLabel}
                  >
                    Login
                  </Button>
                </Animated.View>
              </Pressable>
            </Animated.View>
          </View>
        </Animated.View>

        <Animated.View style={{ opacity: footOpacity, transform: [{ translateY: footTranslateY }] }}>
          <View style={styles.switchModeRow}>
            <Text style={styles.switchModeText}>{"Don't have an account? "}</Text>
            <Pressable
              onPressIn={() => runLinkTapScale(regLinkScale)}
              onPress={() => navigation.navigate("Registration")}
            >
              <Animated.Text style={[styles.switchModeLink, { transform: [{ scale: regLinkScale }] }]}>Create one</Animated.Text>
            </Pressable>
          </View>
        </Animated.View>
      </Animated.View>
      {isLoading && (
        <Animated.View style={[styles.loadingOverlay, { opacity: overlayOpacity }]}>
          <Animated.View style={{ transform: [{ scale: lottieScale }] }}>
            <LottieView source={require("../../assets/Loading.json")} autoPlay loop style={styles.loadingAnimation} />
          </Animated.View>
        </Animated.View>
      )}
    </KeyboardAvoidingView>
  );
};
