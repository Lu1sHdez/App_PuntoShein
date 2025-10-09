import { StyleSheet, Dimensions } from "react-native";
import { colors } from "../constants/theme";

const { width } = Dimensions.get("window");

export const menuStyles = StyleSheet.create({
  drawerContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    width: width * 0.7,
    height: "100%",
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
    zIndex: 20,
  },

  header: {
    alignItems: "center",
    paddingHorizontal: 25,
    paddingTop: 60,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderColor: "#EAEAEA",
  },

  closeButton: {
    position: "absolute",
    top: 50,
    left: 20,
    zIndex: 10,
    padding: 8,
  },

  avatar: {
    alignItems: "center",
    width: 70,
    height: 70,
    borderRadius: 35,
    marginBottom: 10,
  },

  userName: {
    fontSize: 22,
    fontFamily: "Poppins_700Bold",
    color: colors.textPrimary,
  },

  userEmail: {
    fontSize: 16,
    fontFamily: "Poppins_400Regular",
    color: "#828282",
  },

  drawerContent: {
    paddingHorizontal: 25,
    paddingTop: 20,
  },

  drawerItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: 10,
    marginBottom: 5,
  },

  drawerText: {
    fontSize: 20,
    fontFamily: "Poppins_500Medium",
    marginLeft: 12,
  },

  activeItem: {
    backgroundColor: "#D4E3FC",
  },

  divider: {
    height: 1,
    backgroundColor: "#EAEAEA",
    marginVertical: 15,
  },
  overlay:{
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.3)",
    zIndex: 15,
  },
  userRole:{
    fontSize:14,
    fontFamily:"Poppins_400Regular",
    color:colors.suave
  }
});
