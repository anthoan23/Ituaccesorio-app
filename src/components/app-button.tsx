import { Pressable, StyleSheet, Text, type StyleProp, type ViewStyle } from "react-native";

import { colors, fontFamily, radius } from "@/theme";

type Variant = "primary" | "ghost" | "danger";

type Props = {
  titulo: string;
  onPress?: () => void;
  variant?: Variant;
  disabled?: boolean;
  small?: boolean;
  style?: StyleProp<ViewStyle>;
};

/** Botón del design system: primario amarillo, ghost y peligro rojo. */
export function AppButton({ titulo, onPress, variant = "primary", disabled, small, style }: Props) {
  const base = [styles.base, variant === "primary" && styles.primary, variant === "ghost" && styles.ghost, variant === "danger" && styles.danger, small && styles.small, disabled && styles.disabled, style];

  return (
    <Pressable
      onPress={disabled ? undefined : onPress}
      disabled={disabled}
      style={({ pressed }) => [base, pressed && !disabled && styles.pressed]}
    >
      <Text
        style={[
          styles.texto,
          { color: variant === "primary" ? colors.ink : variant === "danger" ? colors.redBright : colors.text },
          small && styles.textoSmall,
          disabled && styles.textoDisabled,
        ]}
      >
        {titulo}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    height: 50,
    borderRadius: radius.md,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  small: { height: 40, paddingHorizontal: 14 },
  primary: {
    backgroundColor: colors.yellow,
    shadowColor: colors.yellow,
    shadowOpacity: 0.28,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  ghost: { backgroundColor: "transparent", borderWidth: 1, borderColor: colors.border },
  danger: { backgroundColor: "rgba(220,38,38,0.2)", borderWidth: 1, borderColor: colors.redBright },
  disabled: { opacity: 0.4 },
  pressed: { opacity: 0.85 },
  texto: { fontFamily: fontFamily.bodyExtraBold, fontSize: 14, letterSpacing: 0.5 },
  textoSmall: { fontSize: 13 },
  textoDisabled: { color: colors.textSoft },
});
