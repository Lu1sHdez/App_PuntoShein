import { StyleSheet } from "react-native";
import { colors, fonts, fontSizes, spacing, metrics } from "../constants/theme";

const { width, height } = metrics;

export const styles = StyleSheet.create({
  scrollContainer: {
    flex: 1,
    backgroundColor: colors.white,
    paddingHorizontal: width * 0.05,
    paddingTop: height * 0.06,
  },

  /** ---------- AppBar ---------- */
  appBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: height * 0.03,
  },
  menuButton: {
    padding: spacing.xs,
    zIndex: 2,
  },
  titleWrapper: {
    position: "absolute",
    left: 0,
    right: 0,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontFamily: fonts.bold,
    fontSize: fontSizes.title,
    color: colors.textPrimary,
    textAlign: "center",
  },

  /** ---------- Tarjetas resumen ---------- */
  cardsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: height * 0.02,
  },
  card: {
    width: "47%",
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.graySoft,
    borderRadius: 12,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  iconChip: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.grayLight,
    marginBottom: spacing.xs,
  },
  cardTitle: {
    fontFamily: fonts.medium,
    fontSize: fontSizes.body,
    color: colors.textPrimary,
  },
  cardValue: {
    fontFamily: fonts.bold,
    fontSize: fontSizes.subtitle,
    color: colors.textPrimary,
  },
  cardSubtitle: {
    fontFamily: fonts.regular,
    fontSize: fontSizes.small,
    color: colors.textSecondary,
  },

  /** ---------- Accesos rápidos ---------- */
  quickAccessSection: { marginBottom: height * 0.03 },
  sectionTitle: {
    fontFamily: fonts.medium,
    fontSize: fontSizes.body,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  quickAccessContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  quickButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    height: 46,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.graySoft,
    backgroundColor: colors.white,
    marginHorizontal: 4,
    gap: 6,
  },
  primaryButton: { borderColor: colors.primary },
  secondaryButton: { borderColor: colors.graySoft },
  quickButtonText: {
    fontFamily: fonts.medium,
    fontSize: fontSizes.small,
    color: colors.textPrimary,
  },

  /** ---------- Actividad reciente ---------- */
  activitySection: { marginBottom: height * 0.05 },
  activityHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.xs,
  },
  linkText: {
    fontFamily: fonts.regular,
    fontSize: fontSizes.small,
    color: colors.primary,
  },
  activityItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.grayLight,
  },
  activityContent: { flex: 1, marginRight: 10 },
  activityTitle: {
    fontFamily: fonts.medium,
    fontSize: fontSizes.body,
    color: colors.textPrimary,
    marginBottom: 2,
  },
  activityMeta: {
    fontFamily: fonts.regular,
    fontSize: fontSizes.small,
    color: colors.textSecondary,
  },
  activityTime: {
    fontFamily: fonts.regular,
    fontSize: fontSizes.small,
    color: colors.textSecondary,
  },
});
