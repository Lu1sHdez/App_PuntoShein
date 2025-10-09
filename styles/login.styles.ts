// src/styles/login.styles.ts
import { StyleSheet, Dimensions } from 'react-native';
import { colors, fontSizes, spacing } from '../constants/theme'; 

const { width, height } = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: height * 0.06,
    paddingHorizontal: width * 0.05,
    backgroundColor: colors.white,
  },
  inputContainer: {
    width: '100%',
    marginBottom: spacing.sm,
  },
  logo: {
    width: width * 0.4, 
    height: width * 0.4, 
    marginBottom: spacing.md,
    marginTop:-100
  },
  title: {
    fontFamily: 'Poppins_700Bold',
    fontSize: fontSizes.title,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  subtitleText: {
    textAlign: 'left',
    fontFamily: 'Poppins_400Regular',
    maxWidth: width * 0.9,
    fontSize: width * 0.04,
    color: "#828282",
    marginTop: height * 0.01,
  },
  input: {
    marginTop: height * 0.004,
    width: '100%',
    paddingVertical: 12,
    paddingHorizontal: width * 0.05,
    borderRadius: 8,
    backgroundColor: colors.grayLight,
    marginBottom: spacing.sm,
    fontSize: fontSizes.body,
    fontFamily: 'Poppins_400Regular',
    color: colors.textPrimary,
  },
  inputLabel: {
    fontFamily: 'Poppins_500Medium',
    fontSize: fontSizes.body, 
    color: colors.textPrimary,
    marginBottom: spacing.xs,
    textAlign: 'left',
  },
  
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    marginBottom: spacing.md,
  },
  eyeIconContainer: {
    position: 'absolute',
    right: width * 0.05, 
    top: '60%',
    transform: [{ translateY: -12 }],
    zIndex: 2,
    padding: 2, 
  },
  footerText: {
    fontFamily: 'Poppins_300Light',
    fontSize: fontSizes.textpie,
    color: colors.textSecondary,
    marginTop: 200,
  },
});
