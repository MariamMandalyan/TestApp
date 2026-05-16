import { StyleSheet } from "react-native";
import { pixel } from "../../utils/nativePixel";
import { colors } from "../../utils/tokens";

export const styles = StyleSheet.create({
  container: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    gap: pixel(12),
    backgroundColor: colors.flowerCard,
  },
  avatar: {
    width: pixel(40),
    height: pixel(40),
    borderRadius: pixel(20),
  },
  name: {
    color: colors.flowerInk,
    fontSize: pixel(15),
    fontWeight: "600",
  },
});
