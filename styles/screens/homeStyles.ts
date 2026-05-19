import { StyleSheet } from "react-native";
import { BorderRadius, Spacing } from "../../design-system/tokens/spacing";
import { TextStyles } from "../../design-system/tokens/typography";

export const colors = {
  primary: "#FFD600",       // amarelo principal
  primaryDark: "#FFC400",
  secondary: "#FFF8CC",

  background: "#0A0A0A",    // preto fundo
  surface: "#1A1A1A",       // cards

  text: "#FFFFFF",
  textSecondary: "#B3B3B3",

  border: "#2A2A2A",

  success: "#22C55E",
  error: "#EF4444",

  shadow: "#000000",
};

export const homeStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: Spacing.xl,
  },

  header: {
    paddingTop: Spacing["4xl"],
    paddingBottom: Spacing.xl,
    alignItems: "center",
  },

  logo: {
    width: 100,
    height: 150,
    marginBottom: Spacing.xl,
    borderRadius: BorderRadius["2xl"],

    shadowColor: colors.shadow,
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.3,
    shadowRadius: 20,

    elevation: 10,
  },

  welcome: {
    ...TextStyles.title,
    fontWeight: "bold",
    color: colors.primary,
    marginBottom: Spacing.xs,
    letterSpacing: -0.2,
    lineHeight: 26,
    textAlign: "center",
  },

  subTitle: {
    ...TextStyles.caption,
    color: colors.textSecondary,
    fontSize: 14,
    fontWeight: "500",
    lineHeight: 22,
    letterSpacing: 0.3,
    opacity: 0.9,
    marginTop: 4,
    textAlign: "center",
  },

  content: {
    flex: 1,
  },

  initializeButton: {
    width: "100%",
    height: 55,
    backgroundColor: colors.primary,
    borderRadius: 12,
    marginTop: Spacing.xl,

    justifyContent: "center",
    alignItems: "center",

    shadowColor: colors.primary,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 10,

    elevation: 6,
  },

  card: {
    backgroundColor: colors.surface,
    padding: Spacing.xl,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.xl,

    borderWidth: 1,
    borderColor: colors.border,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,

    elevation: 4,
  },

  cardTitle: {
    ...TextStyles.title,
    fontWeight: "bold",
    color: colors.primary,
    marginBottom: Spacing.md,
    letterSpacing: -0.2,
  },

  cardDescription: {
    ...TextStyles.caption,
    color: colors.textSecondary,
    lineHeight: 20,
  },

  feature: {
    alignItems: "center",
  },

  featureIcon: {
    fontSize: 30,
    color: colors.primary,
    marginBottom: Spacing.xs,
  },

  featureText: {
    ...TextStyles.small,
    color: colors.primary,
    fontWeight: "600",
  },

  buttons: {
    paddingBottom: Spacing["4xl"],
  },

  button: {
    marginBottom: Spacing.sm,
  },
});