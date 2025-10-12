import { StyleSheet } from "react-native";
import { colors, fonts, fontSizes, spacing, metrics } from "../constants/theme";

export const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "flex-start",
    alignItems: "center",
    backgroundColor: colors.white,
    paddingTop: metrics.height * 0.06,
    paddingHorizontal: metrics.width * 0.05,
  },
  logo: {
    width: metrics.width * 0.4,
    height: metrics.width * 0.4,
    marginBottom: spacing.md,
  },
  image: {
    width: metrics.width * 0.85,
    height: metrics.height * 0.3,
    marginVertical: spacing.lg,
  },
  title: {
    fontFamily: fonts.bold,
    fontSize: fontSizes.title,
    color: colors.textPrimary,
    textAlign: "center",
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontFamily: fonts.regular,
    fontSize: fontSizes.subtitle,
    color: colors.textSecondary,
    textAlign: "center",
    maxWidth: "75%",
    marginTop: spacing.xs,
  },
  footerText: {
    fontFamily: fonts.regular,
    fontSize: fontSizes.small,
    color: colors.textSecondary,
    marginTop: metrics.height * 0.1,
  },
});
