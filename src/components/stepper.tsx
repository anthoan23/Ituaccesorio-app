import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { colors, fontFamily } from "@/theme";

type Props = {
  cantidad: number;
  onChange: (nueva: number) => void;
};

/** Stepper − / cantidad / + (limpia el ítem al llegar a 0 desde el padre). */
export function Stepper({ cantidad, onChange }: Props) {
  return (
    <View style={styles.row}>
      <Pressable hitSlop={6} onPress={() => onChange(cantidad - 1)} style={({ pressed }) => [styles.btn, pressed && styles.pressed]}>
        <Ionicons name="remove" size={14} color={colors.text} />
      </Pressable>
      <Text style={styles.cantidad}>{cantidad}</Text>
      <Pressable hitSlop={6} onPress={() => onChange(cantidad + 1)} style={({ pressed }) => [styles.btn, pressed && styles.pressed]}>
        <Ionicons name="add" size={14} color={colors.text} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: 10 },
  btn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  pressed: { opacity: 0.7 },
  cantidad: { fontFamily: fontFamily.bodyBold, fontSize: 14, color: colors.text, minWidth: 20, textAlign: "center" },
});
