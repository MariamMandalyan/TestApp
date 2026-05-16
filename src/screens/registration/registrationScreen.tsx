import { useEffect, useMemo, useRef, useState } from "react";
import { Animated, Easing, KeyboardAvoidingView, Platform, Pressable, Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Button, Checkbox, TextInput } from "react-native-paper";
import type { RootStackParamList } from "../../navigation/rootStack/rootStack.types";
import { styles } from "./registration.style";
import {
  runButtonPressScale,
  runHorizontalShake,
  runInputFocusScale,
  runInputNudge,
  runLinkTapScale,
  startAccentLinePulse,
  startBrandBreathing,
  startSubtitlePulse,
  runCheckboxPop,
} from "../../utils/formMicroAnimations";

export const RegistrationScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSecure, setIsSecure] = useState(true);
  const [agreed, setAgreed] = useState(false);

  const isDisabled =
    name.trim().length === 0 ||
    email.trim().length === 0 ||
    password.trim().length === 0 ||
    !agreed;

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

  const checkboxOpacity = useRef(new Animated.Value(0)).current;
  const checkboxTranslateY = useRef(new Animated.Value(12)).current;

  const ctaOpacity = useRef(new Animated.Value(0)).current;
  const ctaTranslateY = useRef(new Animated.Value(12)).current;

  const footOpacity = useRef(new Animated.Value(0)).current;
  const footTranslateY = useRef(new Animated.Value(8)).current;

  const glowPulse = useRef(new Animated.Value(0)).current;
  const glowPulseB = useRef(new Animated.Value(0)).current;

  const nameFocusS = useRef(new Animated.Value(1)).current;
  const nameNudgeS = useRef(new Animated.Value(1)).current;
  const emailFocusS = useRef(new Animated.Value(1)).current;
  const emailNudgeS = useRef(new Animated.Value(1)).current;
  const passwordFocusS = useRef(new Animated.Value(1)).current;
  const passwordNudgeS = useRef(new Animated.Value(1)).current;
  const nameScale = useMemo(() => Animated.multiply(nameFocusS, nameNudgeS), [nameFocusS, nameNudgeS]);
  const emailScale = useMemo(() => Animated.multiply(emailFocusS, emailNudgeS), [emailFocusS, emailNudgeS]);
  const passwordScale = useMemo(() => Animated.multiply(passwordFocusS, passwordNudgeS), [passwordFocusS, passwordNudgeS]);
  const checkboxScale = useRef(new Animated.Value(1)).current;
  const createBtnScale = useRef(new Animated.Value(1)).current;
  const agreedSkipPop = useRef(true);
  const brandBreathScale = useRef(new Animated.Value(1)).current;
  const subtitlePulseOpacity = useRef(new Animated.Value(1)).current;
  const accentLinePulseOpacity = useRef(new Animated.Value(1)).current;
  const ctaShakeX = useRef(new Animated.Value(0)).current;
  const loginLinkScale = useRef(new Animated.Value(1)).current;
  const termsLinkScale = useRef(new Animated.Value(1)).current;
  const eyeIconSpin = useRef(new Animated.Value(0)).current;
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
        block(checkboxOpacity, checkboxTranslateY, 0),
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
    checkboxOpacity,
    checkboxTranslateY,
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
    if (agreedSkipPop.current) {
      agreedSkipPop.current = false;
      return;
    }
    runCheckboxPop(checkboxScale);
  }, [agreed, checkboxScale]);

  useEffect(() => {
    Animated.spring(eyeIconSpin, {
      toValue: isSecure ? 0 : 1,
      friction: 8,
      tension: 100,
      useNativeDriver: true,
    }).start();
  }, [isSecure, eyeIconSpin]);

  const onCreateAccount = () => {
    navigation.replace("Posts");
  };

  const topGlowScale = glowPulse.interpolate({ inputRange: [0, 1], outputRange: [1, 1.12] });
  const topGlowOpacity = glowPulse.interpolate({ inputRange: [0, 1], outputRange: [0.55, 1] });
  const botGlowScale = glowPulseB.interpolate({ inputRange: [0, 1], outputRange: [1, 1.1] });
  const botGlowOpacity = glowPulseB.interpolate({ inputRange: [0, 1], outputRange: [0.6, 1] });
  const eyeRotate = eyeIconSpin.interpolate({ inputRange: [0, 1], outputRange: ["0deg", "180deg"] });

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
          <Text style={styles.title}>Create account</Text>
          <Animated.Text style={[styles.subtitle, { opacity: subtitlePulseOpacity }]}>Start your smart home journey</Animated.Text>
          <Animated.View
            style={[
              styles.titleAccentLine,
              { transform: [{ scaleX: accentScaleX }], opacity: accentLinePulseOpacity },
            ]}
          />
        </Animated.View>

        <Animated.View style={{ opacity: fieldsOpacity, transform: [{ translateY: fieldsTranslateY }] }}>
          <Text style={styles.label}>Name</Text>
          <Animated.View style={{ transform: [{ scale: nameScale }] }}>
            <TextInput
              mode="outlined"
              style={styles.input}
              outlineStyle={styles.inputOutline}
              contentStyle={styles.inputContent}
              placeholder="Johan orindo"
              value={name}
              onChangeText={(t) => {
                setName(t);
                runInputNudge(nameNudgeS);
              }}
              onFocus={() => runInputFocusScale(nameFocusS, true)}
              onBlur={() => {
                runInputFocusScale(nameFocusS, false);
                nameNudgeS.setValue(1);
              }}
              autoCorrect={false}
            />
          </Animated.View>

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
              secureTextEntry={isSecure}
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
              right={
                <Animated.View style={{ transform: [{ rotate: eyeRotate }] }}>
                  <TextInput.Icon icon={isSecure ? "eye-off" : "eye"} onPress={() => setIsSecure((prev) => !prev)} />
                </Animated.View>
              }
            />
          </Animated.View>
        </Animated.View>

        <Animated.View style={{ opacity: checkboxOpacity, transform: [{ translateY: checkboxTranslateY }] }}>
          <View style={styles.checkboxRow}>
            <Animated.View style={{ transform: [{ scale: checkboxScale }] }}>
              <Checkbox status={agreed ? "checked" : "unchecked"} onPress={() => setAgreed((prev) => !prev)} color="#3B82F6" />
            </Animated.View>
            <View style={styles.checkboxTextInline}>
              <Text style={styles.checkboxText}>I agree to the </Text>
              <Pressable onPressIn={() => runLinkTapScale(termsLinkScale)} onPress={() => {}}>
                <Animated.Text style={[styles.termsLink, { transform: [{ scale: termsLinkScale }] }]}>Terms of Service</Animated.Text>
              </Pressable>
            </View>
          </View>
        </Animated.View>

        <Animated.View style={{ opacity: ctaOpacity, transform: [{ translateY: ctaTranslateY }] }}>
          <View style={styles.buttonContainer}>
            <Animated.View style={{ transform: [{ translateX: ctaShakeX }] }}>
              <Pressable
                onPress={() => {
                  if (isDisabled) {
                    runHorizontalShake(ctaShakeX);
                    return;
                  }
                  onCreateAccount();
                }}
                onPressIn={() => {
                  if (isDisabled) {
                    runHorizontalShake(ctaShakeX);
                    return;
                  }
                  runButtonPressScale(createBtnScale, true);
                }}
                onPressOut={() => {
                  if (!isDisabled) {
                    runButtonPressScale(createBtnScale, false);
                  }
                }}
              >
                <Animated.View style={{ transform: [{ scale: createBtnScale }] }}>
                  <Button
                    mode="contained"
                    disabled={isDisabled}
                    pointerEvents="none"
                    style={styles.button}
                    contentStyle={styles.buttonContent}
                    labelStyle={styles.buttonLabel}
                  >
                    Create account
                  </Button>
                </Animated.View>
              </Pressable>
            </Animated.View>
          </View>
        </Animated.View>

        <Animated.View style={{ opacity: footOpacity, transform: [{ translateY: footTranslateY }] }}>
          <View style={styles.switchModeRow}>
            <Text style={styles.switchModeText}>{"Already have an account? "}</Text>
            <Pressable onPressIn={() => runLinkTapScale(loginLinkScale)} onPress={() => navigation.navigate("Login")}>
              <Animated.Text style={[styles.switchModeLink, { transform: [{ scale: loginLinkScale }] }]}>Login</Animated.Text>
            </Pressable>
          </View>
        </Animated.View>
      </Animated.View>
    </KeyboardAvoidingView>
  );
};
