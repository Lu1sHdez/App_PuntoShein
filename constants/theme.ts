/* import { Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export const colors = {
  primary: "#2563EB",
  white: "#E1F5FE",
  grayLight: "#F2F2F2",
  suave:"#B3B3BA",
  graySoft: "#E0E0E0",
  grayDark: "#828282",
  black: "#000000",
  textPrimary: "#333333",
  textSecondary: "#828282",
  placeholder: "#BDBDBD",
  link: "#9B51E0",
  success: "#27AE60",
  error: "#EB5757",
};

export const fonts = {
  regular: "Poppins_400Regular",
  semiBold: "Poppins_500Medium",
  bold: "Poppins_700Bold",
};

export const fontSizes = {
  title: width * 0.07,
  subtitle: width * 0.04,
  textpie: width * 0.03,
  txtBoton: width * 0.04,
  body: width * 0.04,
};

export const spacing = {
  xs: width * 0.02,
  sm: width * 0.04,
  md: width * 0.06,
  lg: width * 0.08,
  xl: width * 0.1,
};
 */





import { Dimensions, PixelRatio } from "react-native";

const { width, height } = Dimensions.get("window");

// Escaladores adaptativos
const scale = (size: number) => (width / 375) * size; // 375 = iPhone base
const verticalScale = (size: number) => (height / 812) * size;
const moderateScale = (size: number, factor = 0.5) =>
  size + (scale(size) - size) * factor;

export const colors = {
  primary: "#2563EB",
  white: "#FFFFFF",
  grayLight: "#F2F2F2",
  graySoft: "#E0E0E0",
  grayDark: "#828282",
  black: "#000000",
  textPrimary: "#333333",
  textSecondary: "#828282",
  link: "#9B51E0",
  success: "#27AE60",
  error: "#EB5757",
};

export const fonts = {
  regular: "Poppins_400Regular",
  medium: "Poppins_500Medium",
  bold: "Poppins_700Bold",
};

export const fontSizes = {
  title: moderateScale(22),
  subtitle: moderateScale(16),
  body: moderateScale(14),
  small: moderateScale(12),
  button: moderateScale(15),
};

export const spacing = {
  xs: scale(4),
  sm: scale(8),
  md: scale(16),
  lg: scale(24),
  xl: scale(32),
};

// Exporta también los helpers
export const metrics = { width, height, scale, verticalScale, moderateScale };
