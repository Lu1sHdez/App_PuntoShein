import { StyleSheet, Dimensions, Platform } from "react-native";
import { colors, fonts, fontSizes, spacing } from "../../../constants/theme";

const { width, height } = Dimensions.get("window");
const isSmallDevice = width < 360;
// Escalado adaptable basado en ancho y densidad
const scale = width / 375;
const normalize = (size: number) => Math.round(size * scale);
const isTablet = width > 768;

export const styles = StyleSheet.create({
  /** ===== CONTENEDOR GENERAL ===== **/
  container: {
    flex: 1,
    backgroundColor: colors.white, // usa color global
  },

  /** ===== ENCABEZADO (AppBar) ===== **/
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: spacing.sm, // valor global
    paddingTop: height * 0.06,
    paddingBottom: height * 0.015,
    borderBottomWidth: 1,
    borderColor: colors.graySoft, // color del tema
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
    fontFamily: "Poppins_700Bold",
    fontSize: normalize(20),
    color: colors.textPrimary,
    textAlign: "center",
    marginBottom: spacing.xs,
  },

  /** ===== CONTENIDO ===== **/
  section: {
    paddingHorizontal: spacing.sm,
    paddingTop: spacing.sm,
  },

  /** ===== PIE DE PANTALLA ===== **/
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.white,
    paddingHorizontal: spacing.sm,
    paddingVertical: height * 0.02,
    borderTopWidth: 1,
    borderColor: colors.graySoft,
    elevation: 4,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: -1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },

  /** ===== BOTÓN GUARDAR ===== **/
  saveButtonPrimary: {
    backgroundColor: colors.primary,
    paddingVertical: Platform.OS === "ios" ? 14 : height * 0.018,
    borderRadius: 12,
    alignItems: "center",
  },

  saveButtonText: {
    color: colors.white,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
});
