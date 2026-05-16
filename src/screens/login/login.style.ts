import { StyleSheet } from "react-native";
import { colors } from "../../utils/tokens";
import { pixel } from "../../utils/nativePixel";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#2B3446",
    paddingTop: 100,
    paddingHorizontal: pixel(16),
    justifyContent: "center",
  },
  glowTop: {
    position: "absolute",
    width: pixel(260),
    height: pixel(260),
    borderRadius: pixel(130),
    backgroundColor: "rgba(78, 129, 222, 0.20)",
    top: -pixel(70),
    left: -pixel(80),
  },
  glowBottom: {
    position: "absolute",
    width: pixel(220),
    height: pixel(220),
    borderRadius: pixel(110),
    backgroundColor: "rgba(122, 96, 212, 0.15)",
    right: -pixel(70),
    bottom: pixel(30),
  },
  brand: {
    color: "#F3F7FF",
    fontSize: pixel(32),
    fontFamily: "Poppins_700Bold",
    textAlign: "center",
    marginBottom: pixel(30),
  },
  form: {
    backgroundColor: "rgba(244, 247, 255, 0.95)",
    borderRadius: pixel(24),
    padding: pixel(18),
    gap: pixel(12),
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.45)",
    shadowColor: "#141B28",
    shadowOffset: { width: 0, height: 18 },
    shadowOpacity: 0.25,
    shadowRadius: 24,
    elevation: 8,
  },
  title: {
    color: "#1E293B",
    fontSize: pixel(32),
    fontFamily: "Poppins_700Bold",
    textAlign: "center",
  },
  subtitle: {
    color: "#64748B",
    fontSize: pixel(14),
    fontFamily: "Poppins_400Regular",
    textAlign: "center",
    marginBottom: pixel(6),
  },
  titleAccentLine: {
    alignSelf: "center",
    height: pixel(3),
    borderRadius: pixel(2),
    backgroundColor: "#274C8E",
    marginBottom: pixel(14),
    width: pixel(48),
  },
  label: {
    color: "#334155",
    fontSize: pixel(14),
    fontFamily: "Poppins_500Medium",
  },
  input: {
    backgroundColor: "#FFFFFF",
  },
  inputOutline: {
    borderRadius: pixel(24),
    borderColor: "#B9C4D8",
  },
  inputContent: {
    fontSize: pixel(14),
    fontFamily: "Poppins_400Regular",
  },
  button: {
    borderRadius: pixel(24),
    backgroundColor: "#274C8E",
  },
  buttonContent: {
    height: pixel(44),
  },
  buttonLabel: {
    color: colors.white,
    fontSize: pixel(16),
    fontFamily: "Poppins_500Medium",
  },
  buttonContainer: {
    marginTop: pixel(8),
  },
  switchModeText: {
    marginTop: 0,
    textAlign: "center",
    color: "#64748B",
    fontSize: pixel(14),
    fontFamily: "Poppins_400Regular",
  },
  switchModeRow: {
    flexDirection: "row",
    justifyContent: "center",
    flexWrap: "wrap",
    alignItems: "center",
    marginTop: pixel(4),
  },
  switchModeLink: {
    color: "#274C8E",
    fontSize: pixel(14),
    fontFamily: "Poppins_500Medium",
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(19, 27, 40, 0.58)",
    alignItems: "center",
    justifyContent: "center",
  },
  loadingCard: {
    width: pixel(210),
    borderRadius: pixel(20),
    backgroundColor: "rgba(245, 248, 255, 0.97)",
    alignItems: "center",
    paddingVertical: pixel(16),
    paddingHorizontal: pixel(14),
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.6)",
  },
  loadingAnimation: {
    width: pixel(120),
    height: pixel(120),
  },
  loadingText: {
    marginTop: pixel(4),
    color: "#2A3F67",
    fontSize: pixel(14),
    fontFamily: "Poppins_500Medium",
  },
});
