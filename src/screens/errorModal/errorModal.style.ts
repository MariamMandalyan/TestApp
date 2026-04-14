import { StyleSheet } from "react-native";
import { pixel } from "../../utils/nativePixel";
import { colors } from "../../utils/tokens";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.white,
    paddingHorizontal: pixel(16),
  },
  text: {
    marginTop: pixel(16),
    marginBottom: pixel(12),
    color: colors.black,
    fontSize: pixel(14),
    fontWeight: "500",
    textAlign: "center",
  },
  buttonContainer: {
    width: "100%",
  },
});
