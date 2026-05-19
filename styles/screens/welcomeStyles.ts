// Importa utilitário de estilos
import { StyleSheet } from 'react-native';

// Importa espaçamentos
import { Spacing } from '../../design-system/tokens/spacing';

// Importa tipografia
import { TextStyles } from '../../design-system/tokens/typography';

export const welcomeStyles = StyleSheet.create({

  // Tela inteira
  container: {
    flex: 1,
    backgroundColor: '#0D0D0D', // preto moderno
    paddingHorizontal: Spacing.xl,
    justifyContent: 'space-between',
  },

  // Conteúdo central
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.sm,
  },

  // Logo
  logo: {
    width: 140,
    height: 140,
    marginBottom: Spacing.xl,
    resizeMode: 'contain',
  },

  // Título principal
  title: {
    ...TextStyles.h2,
    fontWeight: '800',
    color: '#FFD600',
    marginBottom: Spacing.md,
    textAlign: 'center',
    letterSpacing: 0.5,
  },

  // Subtítulo
  subtitle: {
    ...TextStyles.body,
    color: '#FFE566',
    textAlign: 'center',
    marginBottom: Spacing.lg,
    lineHeight: 24,
    maxWidth: 320,
  },

  // Texto menor
  description: {
    ...TextStyles.small,
    color: '#A1A1AA',
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: Spacing.md,
    maxWidth: 300,
  },

  // Área dos botões
  buttons: {
    paddingBottom: Spacing['4xl'],
    paddingHorizontal: Spacing.xs,
  },

  // Botão individual
  button: {
    marginBottom: Spacing.md,
    borderRadius: 14,
    overflow: 'hidden',
  },

});