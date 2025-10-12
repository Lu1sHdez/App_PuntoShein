import { StyleSheet } from "react-native";
import { colors, spacing, fonts, fontSizes, metrics } from "../constants/theme";

const { width, height } = metrics;

export const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    justifyContent: "center",
    paddingVertical: height * 0.05,
    backgroundColor: colors.white,
  },

  container: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: width * 0.07,
  },

  logo: {
    width: width * 0.45,
    height: width * 0.45,
    marginBottom: height * 0.03,
    marginTop: -height * 0.05,
  },

  title: {
    fontFamily: fonts.bold,
    fontSize: fontSizes.title,
    color: colors.textPrimary,
    textAlign: "center",
    marginBottom: spacing.xs,
  },

  subtitleText: {
    textAlign: "center",
    fontFamily: fonts.regular,
    maxWidth: width * 0.8,
    fontSize: fontSizes.body,
    color: colors.textSecondary,
    marginBottom: height * 0.025,
  },

  inputContainer: {
    width: "100%",
    marginBottom: spacing.sm,
  },

  inputLabel: {
    fontFamily: fonts.medium,
    fontSize: fontSizes.small,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },

  input: {
    width: "100%",
    paddingVertical: spacing.sm,
    paddingHorizontal: width * 0.04,
    borderRadius: 10,
    backgroundColor: colors.grayLight,
    fontSize: fontSizes.body,
    fontFamily: fonts.regular,
    color: colors.textPrimary,
  },

  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    marginBottom: spacing.md,
  },

  eyeIconContainer: {
    position: "absolute",
    right: width * 0.03,
    top: "60%",
    transform: [{ translateY: -12 }],
    zIndex: 2,
  },

  footerText: {
    fontFamily: fonts.regular,
    fontSize: fontSizes.small,
    color: colors.textSecondary,
    textAlign: "center",
    marginTop: height * 0.1,
  },
});
