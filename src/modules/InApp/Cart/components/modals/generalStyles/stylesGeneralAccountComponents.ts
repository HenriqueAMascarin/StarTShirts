import { StyleSheet } from 'react-native';

export const stylesGeneralCartModals = StyleSheet.create({
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 30,
    paddingBottom: 40,
    paddingHorizontal: 25,
    gap: 20,
  },
  textContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontFamily: 'InterBold',
  },
  description: {
    fontFamily: 'InterMedium',
  },
});
