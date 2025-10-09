import { StyleSheet, Dimensions } from "react-native";
import { colors } from "../constants/theme";

const { width, height } = Dimensions.get("window");


// Escalado adaptable (base 375 px ancho)
const scale = width / 375;
const normalize = (size: number) => Math.round(size * scale);

export const iconSize = normalize(22);


export const menuStyles = StyleSheet.create({
  drawerContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    width: width * 0.72,
    height: "100%",
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 10,
    zIndex: 20,
    borderRightWidth: 0,
  },

  header: {
    alignItems: "center",
    paddingHorizontal: width * 0.06,
    paddingTop: height * 0.08,
    paddingBottom: height * 0.025,
    borderBottomWidth: 1,
    borderColor: "#EAEAEA",
  },

  closeButton: {
    position: "absolute",
    top: height * 0.07,
    left: width * 0.05,
    zIndex: 10,
    padding: normalize(8),
  },

  avatar: {
    width: width * 0.22,
    height: width * 0.22,
    borderRadius: (width * 0.22) / 2,
    marginBottom: height * 0.015,
  },

  userRole: {
    fontSize: normalize(13),
    fontFamily: "Poppins_400Regular",
    color: colors.suave,
  },

  userName: {
    fontSize: normalize(20),
    fontFamily: "Poppins_700Bold",
    color: colors.textPrimary,
    marginTop: height * 0.005,
  },

  userEmail: {
    fontSize: normalize(14),
    fontFamily: "Poppins_400Regular",
    color: "#828282",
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
    borderRadius: normalize(10),
    marginBottom: height * 0.005,
  },

  drawerText: {
    fontSize: normalize(16),
    fontFamily: "Poppins_500Medium",
    marginLeft: normalize(10),
  },

  activeItem: {
    backgroundColor: "#D4E3FC",
  },

  divider: {
    height: 1,
    backgroundColor: "#EAEAEA",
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
