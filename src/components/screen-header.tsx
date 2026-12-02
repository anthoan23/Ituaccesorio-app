import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { ReactNode } from "react";

import { colors, spacing } from "@/theme";

type Props = {
  titulo: string;
  subtitulo?: string;
  alVolver?: () => void;
  right?: ReactNode;
};

/** Header estándar: botón atrás circular + título con punto amarillo. */
export function ScreenHeader({ titulo, subtitulo, alVolver, right }: Props) {
  return (
    <View style={styles.header}>
      {alVolver && (
        <Pressable hitSlop={10} onPress={alVolver} style={({ pressed }) => [styles.back, pressed && { opacity: 0.7 }]}>
          <Ionicons name="arrow-back" size={20} color={colors.text} />
        </Pressable>
      )}
      <View style={styles.titulos}>
        <View style={styles.row}>
          <Text style={styles.titulo}>{titulo}</Text>
          <View style={styles.punto} />
        </View>
        {subtitulo ? <Text style={styles.subtitulo}>{subtitulo}</Text> : null}
      </View>
      {right}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingTop: 56,
    paddingBottom: spacing.md,
  },
  back: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  titulos: { flex: 1, gap: 2 },
  row: { flexDirection: "row", alignItems: "center", gap: 6 },
  titulo: { fontSize: 24, color: colors.text },
  punto: { width: 7, height: 7, borderRadius: 4, backgroundColor: colors.yellow },
  subtitulo: { fontSize: 13, color: colors.textMuted },
});
