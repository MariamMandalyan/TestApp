import { StyleSheet } from "react-native";
import { colors } from "../../utils/tokens";
import { pixel } from "../../utils/nativePixel";

export const styles = StyleSheet.create({
  button: {
    width: "100%",
    borderRadius: pixel(14),
    backgroundColor: colors.purple,
    justifyContent: 'center',
    alignItems: "center",
    height: pixel(42)
  },
  buttonPressed: {
    opacity: 0.9,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonText: {
    color: colors.white,
    fontSize: pixel(15),
    fontWeight: "600",
  },
});
