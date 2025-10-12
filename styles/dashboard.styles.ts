import { StyleSheet, Dimensions } from "react-native";
import { colors } from "../constants/theme";

const { width, height } = Dimensions.get("window");
const scale = width / 375;
const normalize = (size: number) => Math.round(size * scale);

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
    padding: 4,
    zIndex: 2 
  },
  titleWrapper: {
    position: "absolute",
    left: 0,
    right: 0,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontFamily: "Poppins_700Bold",
    fontSize: normalize(22),
    color: "#333333",
    textAlign: "center"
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
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E0E0E0",
    borderRadius: 12,
    padding: 16,
    marginBottom: 14,
  },
  iconChip: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F5F5F5",
    marginBottom: 6,
  },
  cardTitle: {
    fontFamily: "Poppins_500Medium",
    fontSize: normalize(14),
    color: "#333333",
  },
  cardValue: {
    fontFamily: "Poppins_700Bold",
    fontSize: normalize(24),
    color: "#333333",
  },
  cardSubtitle: {
    fontFamily: "Poppins_400Regular",
    fontSize: normalize(12),
    color: "#828282",
  },

  /** ---------- Accesos rápidos ---------- */
  quickAccessSection: { marginBottom: height * 0.03 },
  sectionTitle: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: normalize(15),
    color: "#333333",
    marginBottom: 8,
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
    borderColor: "#E0E0E0",
    backgroundColor: "#FFFFFF",
    marginHorizontal: 4,
    gap: 6,
  },
  primaryButton: { borderColor: "#2563EB" },
  secondaryButton: { borderColor: "#E0E0E0" },
  quickButtonText: {
    fontFamily: "Poppins_500Medium",
    fontSize: normalize(14),
    color: "#333333",
  },

  /** ---------- Actividad reciente ---------- */
  activitySection: { marginBottom: height * 0.05 },
  activityHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  linkText: {
    fontFamily: "Poppins_400Regular",
    fontSize: normalize(12),
    color: "#2563EB",
  },
  activityItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
  },
  activityContent: { flex: 1, marginRight: 10 },
  activityTitle: {
    fontFamily: "Poppins_500Medium",
    fontSize: normalize(14),
    color: "#333333",
    marginBottom: 2,
  },
  activityMeta: {
    fontFamily: "Poppins_400Regular",
    fontSize: normalize(12),
    color: "#828282",
  },
  activityTime: {
    fontFamily: "Poppins_400Regular",
    fontSize: normalize(12),
    color: "#828282",
  },
});
