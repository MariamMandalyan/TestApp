import { StyleSheet } from "react-native";
import { pixel } from "../../utils/nativePixel";
import { colors } from "../../utils/tokens";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.greyLight,
  },
  contentContainer: {
    paddingBottom: pixel(24),
  },
  postContainer: {
    width: "100%",
  },
  loaderContainer: {
    paddingTop: pixel(40),
    alignItems: "center",
  },
});
