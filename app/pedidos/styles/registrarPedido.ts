import { StyleSheet, Platform } from "react-native";
import { colors, fonts, fontSizes, spacing, metrics } from "../../../constants/theme";

const { width, height } = metrics;

export const styles = StyleSheet.create({
  /** ===== CONTENEDOR GENERAL ===== **/
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },

  /** ===== ENCABEZADO ===== **/
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: spacing.sm,
    paddingTop: height * 0.06,
    paddingBottom: height * 0.015,
    borderBottomWidth: 1,
    borderColor: colors.graySoft,
    backgroundColor: colors.white,
    elevation: 2,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },

  backButton: {
    padding: width * 0.015,
  },

  saveButton: {
    padding: width * 0.015,
  },

  title: {
    fontFamily: fonts.bold,
    fontSize: fontSizes.subtitle,
    color: colors.textPrimary,
    textAlign: "center",
    marginBottom: spacing.xs,
  },

  /** ===== CONTENIDO ===== **/
  section: {
    paddingHorizontal: spacing.sm,
    paddingTop: spacing.sm,
  },

  footer: {
    position: "absolute",
    bottom: height * 0.05,
    left: 0,
    right: 0,
    backgroundColor: colors.white,
    paddingHorizontal: spacing.sm,
    paddingVertical: height * 0.02,
    borderTopWidth: 1,
    borderColor: colors.graySoft,
    elevation: 0,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: -1 },
    shadowOpacity: 0,
    shadowRadius: 3,
  },

  saveButtonPrimary: {
    backgroundColor: colors.primary,
    paddingVertical: Platform.OS === "ios" ? 14 : height * 0.018,
    borderRadius: 12,
    alignItems: "center",
    
  },

  saveButtonText: {
    fontFamily: fonts.medium,
    fontSize: fontSizes.button,
    color: colors.white,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
});
