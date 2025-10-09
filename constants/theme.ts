import { Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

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
