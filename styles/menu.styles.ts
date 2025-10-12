import { StyleSheet } from "react-native";
import { colors, fonts, fontSizes, metrics } from "../constants/theme";

const { width, height } = metrics;

export const iconSize = fontSizes.subtitle;

export const menuStyles = StyleSheet.create({
  drawerContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    width: width * 0.72,
    height: "100%",
    backgroundColor: colors.white,
    shadowColor: colors.black,
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 10,
    zIndex: 20,
  },

  header: {
    alignItems: "center",
    paddingHorizontal: width * 0.06,
    paddingTop: height * 0.08,
    paddingBottom: height * 0.025,
    borderBottomWidth: 1,
    borderColor: colors.graySoft,
  },

  closeButton: {
    position: "absolute",
    top: height * 0.07,
    left: width * 0.05,
    zIndex: 10,
    padding: fontSizes.small,
  },

  avatar: {
    width: width * 0.22,
    height: width * 0.22,
    borderRadius: (width * 0.22) / 2,
    marginBottom: height * 0.015,
  },

  userRole: {
    fontSize: fontSizes.small,
    fontFamily: fonts.regular,
    color: colors.textPrimary,
  },

  userName: {
    fontSize: fontSizes.subtitle,
    fontFamily: fonts.bold,
    color: colors.textPrimary,
    marginTop: height * 0.005,
  },

  userEmail: {
    fontSize: fontSizes.body,
    fontFamily: fonts.regular,
    color: colors.textSecondary,
    marginTop: height * 0.004,
  },

  drawerContent: {
    paddingHorizontal: width * 0.07,
    paddingTop: height * 0.02,
  },

  drawerItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: height * 0.018,
    paddingHorizontal: width * 0.03,
    borderRadius: 10,
    marginBottom: height * 0.005,
  },

  drawerText: {
    fontSize: fontSizes.body,
    fontFamily: fonts.medium,
    marginLeft: 10,
  },

  activeItem: {
    backgroundColor: "#D4E3FC",
  },

  divider: {
    height: 1,
    backgroundColor: colors.graySoft,
    marginVertical: height * 0.02,
  },

  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.3)",
    zIndex: 15,
  },
});
