import { StyleSheet, Dimensions, Platform } from "react-native";
import { colors, fontSizes, spacing } from "../constants/theme";

const { width, height } = Dimensions.get("window");

// Escalado adaptable basado en ancho y densidad
const scale = width / 375;
const normalize = (size: number) => Math.round(size * scale);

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
    fontFamily: "Poppins_700Bold",
    fontSize: normalize(26),
    color: colors.textPrimary,
    textAlign: "center",
    marginBottom: spacing.xs,
  },

  subtitleText: {
    textAlign: "center",
    fontFamily: "Poppins_400Regular",
    maxWidth: width * 0.8,
    fontSize: normalize(14),
    color: "#828282",
    marginBottom: height * 0.025,
  },

  inputContainer: {
    width: "100%",
    marginBottom: spacing.sm,
  },

  inputLabel: {
    fontFamily: "Poppins_500Medium",
    fontSize: normalize(14),
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },

  input: {
    width: "100%",
    paddingVertical: normalize(12),
    paddingHorizontal: width * 0.04,
    borderRadius: 10,
    backgroundColor: colors.grayLight,
    fontSize: normalize(15),
    fontFamily: "Poppins_400Regular",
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

  button: {
    backgroundColor: "#2563EB",
    width: "100%",
    paddingVertical: normalize(14),
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    marginTop: spacing.sm,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3, 
  },

  buttonText: {
    color: "#fff",
    fontFamily: "Poppins_600SemiBold",
    fontSize: normalize(18),
    textTransform: "uppercase",
  },

  footerText: {
    fontFamily: "Poppins_300Light",
    fontSize: normalize(12),
    color: colors.textSecondary,
    textAlign: "center",
    marginTop: height * 0.1,
  },
});
