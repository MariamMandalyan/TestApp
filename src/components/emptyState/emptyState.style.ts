import { StyleSheet } from "react-native";
import { pixel } from "../../utils/nativePixel";
import { colors } from "../../utils/tokens";

export const styles = StyleSheet.create({
  container: {
    width: "100%",
    alignItems: "center",
  },
  text: {
    marginTop: pixel(16),
    marginBottom: pixel(16),
    color: colors.black,
    fontSize: pixel(18),
    fontWeight: "700",
    textAlign: "center",
  },
});
