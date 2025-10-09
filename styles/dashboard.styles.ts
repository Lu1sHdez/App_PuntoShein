import { StyleSheet, Dimensions } from 'react-native';
import { colors, fontSizes, spacing } from '../constants/theme';

const { width, height } = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
    paddingHorizontal: width * 0.03,
    paddingTop: height * 0.04,
  },

  appBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between', // para centrar el título con espacio igual a ambos lados
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.graySoft,
    marginBottom: spacing.md,
  },

  menuButton: {
    width: 40,
    alignItems: 'flex-start',
  },

  titleContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  title: {
    fontFamily: 'Poppins_700Bold',
    fontSize: fontSizes.title,
    color: colors.textPrimary,
    textAlign: 'center',
  },

  card: {
    flex: 1,
    margin: spacing.sm,
    padding: spacing.md,
    borderWidth: 1,
    borderRadius: 12,
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    backgroundColor: colors.white,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },

  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xs,
    marginLeft: -15,
  },

  cardTitle: {
    fontFamily: 'Poppins_500Medium',
    fontSize: 20,
    color: colors.textPrimary,
  },

  cardValue: {
    fontFamily: 'Poppins_700Bold',
    fontSize: 30,
    color: colors.textPrimary,
    marginTop: spacing.xs,
  },

  cardIcon: {
    marginRight: 2,
    alignSelf: 'flex-start',
  },

  cardTextContainer: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    marginLeft: 0,
  },

  quickAccessContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.lg,
  },

  quickAccessButton: {
    flex: 1,
    marginHorizontal: spacing.sm,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: colors.white,
    borderColor: colors.graySoft,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  quickAccessButtonText: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: 16,
    color: colors.textPrimary,
  },

  activityTitle: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: 16,
    color: colors.textPrimary,
    marginTop: spacing.lg,
  },
});
