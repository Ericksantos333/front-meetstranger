import { StyleSheet } from 'react-native';

export const chatSelectStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0A0A',
    padding: 24,
    paddingTop: 60,
  },

  header: {
    marginBottom: 40,
    alignItems: 'center',
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFD600',
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 16,
    color: '#B3B3B3',
    textAlign: 'center',
  },

  categoryContainer: {
    gap: 16,
  },

  categoryCard: {
    backgroundColor: '#1A1A1A',
    padding: 20,
    borderRadius: 16,

    borderWidth: 1,
    borderColor: '#2A2A2A',

    alignItems: 'center',

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },

    shadowOpacity: 0.25,
    shadowRadius: 6,

    elevation: 4,
  },

  icon: {
    fontSize: 32,
    marginBottom: 8,
  },

  name: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFD600',
    marginBottom: 4,
  },

  description: {
    fontSize: 14,
    color: '#B3B3B3',
    textAlign: 'center',
    lineHeight: 20,
  },

  footer: {
    marginTop: 40,
  },
});