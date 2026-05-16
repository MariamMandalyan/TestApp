import { StyleSheet } from "react-native";
import { pixel } from "../../utils/nativePixel";
import { colors } from "../../utils/tokens";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40,
    backgroundColor: colors.flowerBg,
  },
  contentContainer: {
    gap: pixel(16),
    paddingBottom: pixel(24),
    paddingTop: pixel(10),
    paddingHorizontal: pixel(10),
  },
  loaderContainer: {
    paddingTop: pixel(40),
    alignItems: "center",
  },
  footerLoader: {
    paddingVertical: pixel(16),
    alignItems: "center",
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.flowerBg,
    paddingHorizontal: pixel(16),
  },
});
