import { StyleSheet, Dimensions } from 'react-native';
import { colors, spacing, fontSizes } from '../constants/theme';

const { width, height } = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    backgroundColor: colors.white,
    paddingTop: height * 0.06,
    paddingHorizontal: width * 0.05,
  },
  logo: {
    width: width * 0.4,
    height: width * 0.4,
    marginBottom: spacing.md,
  },
  image: {
    width: width * 0.8,
    height: width * 0.45,
    marginVertical: spacing.lg,
  },
  footerText: {
    fontFamily: 'Poppins_400Regular',
    fontSize: fontSizes.textpie,
    color: colors.textSecondary,
    marginTop: height * 0.19,
  },
  subtitle: {
    fontFamily: 'Poppins_400Regular',
    maxWidth: width * 0.60,
    textAlign: 'center',
    fontSize: width * 0.04,
    color: "#828282",
    marginTop: height * 0.01,
  },
  title: {
    fontFamily: 'Poppins_700Bold',
    fontSize: width * 0.06,
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: 1,
  },
});
