import { StyleSheet } from "react-native";
import { pixel } from "../../utils/nativePixel";
import { colors } from "../../utils/tokens";

export const styles = StyleSheet.create({
  card: {
    width: "100%",
    backgroundColor: colors.white,
    borderRadius: pixel(12),
  },
  authorContainer: {
    paddingHorizontal: pixel(16),
    marginTop: pixel(12),
    marginBottom: pixel(16)
  },
  emptyStateContainer: {
    paddingHorizontal: pixel(16),
    paddingBottom: pixel(12),
  },
  coverContainer: {
    position: "relative",
  },
  cover: {
    height: pixel(393),
    width: "100%",
  },
  content: {
    paddingHorizontal: pixel(16),
    paddingTop: pixel(8),
    paddingBottom: pixel(12),
  },
  title: {
    color: colors.black,
    fontSize: pixel(18),
    fontWeight: "700",
  },
  description: {
    marginTop: pixel(8),
    color: colors.black,
    fontSize: pixel(15),
    lineHeight: pixel(20),
  },
  descriptionWrapper: {
    position: "relative",
  },
  hiddenMeasureText: {
    position: "absolute",
    opacity: 0,
    zIndex: -1,
    marginTop: pixel(8),
    color: colors.black,
    fontSize: pixel(15),
    lineHeight: pixel(20),
  },
  showMoreButton: {
    position: "absolute",
    right: 0,
    bottom: 0,
    backgroundColor: colors.white,
    paddingLeft: pixel(8),
  },
  showMoreText: {
    color: colors.purple,
    fontSize: pixel(15),
    fontWeight: "500",
    lineHeight: pixel(20),
  },
  paidOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(0, 0, 0, 0.32)",
    paddingHorizontal: pixel(24),
  },
  paidIconBox: {
    width: pixel(44),
    height: pixel(44),
    borderRadius: pixel(12),
    backgroundColor: colors.purple,
    alignItems: "center",
    justifyContent: "center",
  },
  paidIconCircle: {
    width: pixel(20),
    height: pixel(20),
    borderRadius: pixel(10),
    backgroundColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
  },
  paidIconText: {
    color: colors.purple,
    fontSize: pixel(12),
    fontWeight: "700",
  },
  paidOverlayText: {
    marginTop: pixel(14),
    color: colors.white,
    fontSize: pixel(15),
    fontWeight: "500",
    lineHeight: pixel(22),
    textAlign: "center",
  },
  paidButtonContainer: {
    width: "100%",
    marginTop: pixel(14),
  },
  paidPlaceholderContainer: {
    marginTop: pixel(8),
    gap: pixel(10),
  },
  paidPlaceholderShort: {
    width: "52%",
    height: pixel(26),
    borderRadius: pixel(40),
    backgroundColor: colors.grey,
  },
  paidPlaceholderLong: {
    width: "100%",
    height: pixel(40),
    borderRadius: pixel(40),
    backgroundColor: colors.grey,
  },
  statsSection: {
    paddingTop: 0,
  },
  statsRow: {
    marginTop: pixel(4),
    flexDirection: "row",
    gap: pixel(8),
  },
  pill: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: pixel(4),
    height: pixel(36),
    paddingHorizontal: pixel(10),
    borderRadius: pixel(38),
    backgroundColor: colors.grey,
  },
  favoritePillActive: {
    backgroundColor: colors.pink,
  },
  favoriteText: {
    color: colors.white,
    fontSize: pixel(13),
    fontWeight: "700",
  },
  statText: {
    color: colors.grayDark,
    fontSize: pixel(13),
    fontWeight: "700",
  },
});
