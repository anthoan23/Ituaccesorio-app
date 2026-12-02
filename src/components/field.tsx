import { Text, TextInput, View, StyleSheet, type TextInputProps } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { colors, fontFamily, radius, spacing } from "@/theme";

type Props = {
  label: string;
  icono?: keyof typeof Ionicons.glyphMap;
  opcional?: boolean;
} & TextInputProps;

/** Campo con label, ícono y borde amarillo translúcido (STYLE_GUIDE §6 SearchField). */
export function Field({ label, icono, opcional, style, ...rest }: Props) {
  return (
    <View style={styles.wrap}>
      <View style={styles.labelRow}>
        <Text style={styles.label}>{label}</Text>
        {opcional && <Text style={styles.tag}>Opcional</Text>}
      </View>
      <View style={styles.inputRow}>
        {icono && <Ionicons name={icono} size={16} color={colors.textSoft} />}
        <TextInput
          style={[styles.input, !icono && { paddingLeft: 2 }]}
          placeholderTextColor={colors.placeholder}
          {...rest}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 6 },
  labelRow: { flexDirection: "row", alignItems: "center", gap: spacing.sm },
  label: { fontFamily: fontFamily.bodyExtraBold, fontSize: 11, letterSpacing: 0.8, color: colors.textMuted, textTransform: "uppercase" },
  tag: { fontFamily: fontFamily.bodyBold, fontSize: 9, color: colors.yellow, backgroundColor: "rgba(243,197,0,0.12)", borderColor: "rgba(243,197,0,0.3)", borderWidth: 1, borderRadius: radius.pill, overflow: "hidden", paddingVertical: 2, paddingHorizontal: 8 },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    backgroundColor: colors.inputBg,
    borderWidth: 1,
    borderColor: colors.inputBorder,
    borderRadius: radius.md,
    paddingVertical: 12,
    paddingHorizontal: 14,
  },
  input: { flex: 1, color: colors.text, fontFamily: fontFamily.bodyMedium, fontSize: 14, padding: 0 },
});

export default Field;
