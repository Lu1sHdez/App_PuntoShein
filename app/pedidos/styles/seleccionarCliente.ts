import { StyleSheet, Dimensions, Platform } from "react-native";

const { width, height } = Dimensions.get("window");
const isSmallDevice = width < 360;
const isTablet = width > 768;

export const styles = StyleSheet.create({
  section: {
    paddingHorizontal: width * 0.05,
    paddingTop: height * 0.02,
  },

  // === FILA PRINCIPAL ===
  rowContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  // === ETIQUETA ===
  label: {
    fontFamily: "Poppins_500Medium",
    fontSize: isSmallDevice ? 14 : isTablet ? 20 : 16,
    color: "#333333",
    marginRight: 10,
    flexShrink: 0,
  },

  // === SELECTOR DE CLIENTE ===
  dropdownInline: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#E0E0E0",
    borderRadius: 10,
    paddingVertical: Platform.OS === "ios" ? 10 : height * 0.012,
    paddingHorizontal: width * 0.03,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#FFF",
  },

  dropdownText: {
    color: "#333333",
    fontFamily: "Poppins_400Regular",
    fontSize: isSmallDevice ? 14 : isTablet ? 18 : 16,
  },

  // === BOTÓN NUEVO CLIENTE ===
  newClientBtn: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: height * 0.01,
  },
  addLink: {
    color: "#2563EB",
    fontFamily: "Poppins_500Medium",
    fontSize: isSmallDevice ? 14 : isTablet ? 18 : 16,
    marginTop: 4,
    textDecorationLine: "underline",
  },

  // === MODAL GENERAL ===
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.4)",
    paddingHorizontal: width * 0.03,
  },

  modalContainer: {
    width: "90%",
    maxHeight: height * 0.75,
    backgroundColor: "#FFF",
    borderRadius: 12,
    padding: width * 0.04,
    elevation: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    transform: [{ scale: 1 }],
  },
  

  modalTitle: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: isSmallDevice ? 16 : isTablet ? 22 : 18,
    color: "#333",
    marginBottom: 12,
    textAlign: "center",
  },

  // === ELEMENTOS DE LA LISTA ===
  modalItem: {
    paddingVertical: height * 0.012,
    borderBottomWidth: 1,
    borderBottomColor: "#EAEAEA",
  },
  modalItemText: {
    fontFamily: "Poppins_500Medium",
    fontSize: isSmallDevice ? 14 : isTablet ? 18 : 16,
    color: "#333",
  },
  modalSubText: {
    fontFamily: "Poppins_400Regular",
    fontSize: isSmallDevice ? 12 : isTablet ? 16 : 13,
    color: "#777",
  },

  // === TEXTOS DE VACÍO ===
  emptyText: {
    textAlign: "center",
    fontFamily: "Poppins_400Regular",
    fontSize: isSmallDevice ? 13 : isTablet ? 17 : 15,
    color: "#777",
    marginVertical: height * 0.02,
  },

  // === BOTONES ===
  modalCloseBtn: {
    backgroundColor: "#2563EB",
    paddingVertical: height * 0.015,
    borderRadius: 8,
    alignItems: "center",
    marginTop: height * 0.015,
  },
  modalCloseText: {
    color: "#FFF",
    fontFamily: "Poppins_500Medium",
    fontSize: isSmallDevice ? 14 : isTablet ? 18 : 16,
  },

  // === INPUTS ===
  input: {
    borderWidth: 1,
    borderColor: "#E0E0E0",
    borderRadius: 8,
    paddingVertical: Platform.OS === "ios" ? 10 : height * 0.012,
    paddingHorizontal: width * 0.03,
    fontFamily: "Poppins_400Regular",
    fontSize: isSmallDevice ? 13 : isTablet ? 17 : 14,
    color: "#333",
    marginBottom: height * 0.012,
  },

  // === GÉNERO ===
  genderContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginVertical: height * 0.015,
  },
  genderOption: {
    borderWidth: 1,
    borderColor: "#E0E0E0",
    borderRadius: 8,
    paddingVertical: height * 0.01,
    paddingHorizontal: width * 0.06,
    backgroundColor: "#FFF",
  },
  genderOptionSelected: {
    borderColor: "#2563EB",
    backgroundColor: "#DBEAFE",
  },
  genderText: {
    fontFamily: "Poppins_400Regular",
    fontSize: isSmallDevice ? 13 : isTablet ? 17 : 14,
    color: "#333",
  },
  genderTextSelected: {
    color: "#2563EB",
    fontFamily: "Poppins_500Medium",
  },
});
