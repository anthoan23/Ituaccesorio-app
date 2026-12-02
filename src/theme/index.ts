/**
 * Design System "Ituaccesorio — Dark Glass"
 * Tokens según STYLE_GUIDE.md (derivados de la web oficial).
 */
export const colors = {
  bg: "#1E1E1E",
  bgDeep: "#0A0A0A",
  bgSoft: "#151515",
  surface: "rgba(255,255,255,0.06)",
  surfaceStrong: "rgba(255,255,255,0.08)",
  border: "rgba(255,255,255,0.08)",
  borderSoft: "rgba(255,255,255,0.04)",

  text: "#FFFFFF",
  textMuted: "rgba(255,255,255,0.65)",
  textSoft: "rgba(255,255,255,0.5)",

  yellow: "#F3C500",
  yellowSoft: "#F8DD69",
  ink: "#121212",

  green: "#34C759",
  greenBright: "#22C55E",
  red: "#FF3B30",
  redBright: "#EF4444",
  blue: "#007AFF",
  orange: "#FD7E14",
  cyan: "#17A2B8",
  gray: "#9CA3AF",
  amber: "#F59E0B",

  inputBg: "rgba(255,255,255,0.06)",
  inputBorder: "rgba(243,197,0,0.35)",
  placeholder: "rgba(255,255,255,0.45)",

  overlay: "rgba(0,0,0,0.7)",
} as const;

export const radius = {
  sm: 10,
  md: 12,
  lg: 16,
  xl: 18,
  pill: 999,
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

export const fontFamily = {
  heading: "SpaceGrotesk_700Bold",
  headingMedium: "SpaceGrotesk_500Medium",
  body: "Manrope_400Regular",
  bodyMedium: "Manrope_500Medium",
  bodyBold: "Manrope_700Bold",
  bodyExtraBold: "Manrope_800ExtraBold",
} as const;

/** Tasa de cambio mock (la web muestra doble moneda). */
export const tasas = {
  oficial: 219.7,
  paralelo: 216.8,
} as const;
