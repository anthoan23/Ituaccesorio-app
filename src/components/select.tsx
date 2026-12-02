import { useState } from "react";
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { colors, fontFamily, radius, spacing } from "@/theme";

type Props = {
  valor: string;
  opciones: readonly string[];
  onChange: (valor: string) => void;
};

/** Selector estilizado: campo tipo input + hoja inferior con las opciones (sin dependencias nativas). */
export function Select({ valor, opciones, onChange }: Props) {
  const [abierto, setAbierto] = useState(false);

  return (
    <>
      <Pressable onPress={() => setAbierto(true)} style={({ pressed }) => [styles.campo, pressed && { opacity: 0.85 }]}>
        <Text style={styles.valor}>{valor}</Text>
        <Ionicons name="chevron-down" size={16} color={colors.textSoft} />
      </Pressable>

      <Modal visible={abierto} transparent animationType="slide" onRequestClose={() => setAbierto(false)}>
        <Pressable style={styles.overlay} onPress={() => setAbierto(false)}>
          <Pressable style={styles.hoja} onPress={() => {}}>
            <View style={styles.asa} />
            <Text style={styles.titulo}>Selecciona una opción</Text>
            <ScrollView style={styles.lista} showsVerticalScrollIndicator={false}>
              {opciones.map((op) => {
                const activa = op === valor;
                return (
                  <Pressable
                    key={op}
                    onPress={() => {
                      onChange(op);
                      setAbierto(false);
                    }}
                    style={({ pressed }) => [styles.opcion, pressed && { opacity: 0.7 }]}
                  >
                    <Text style={[styles.opcionTexto, activa && styles.opcionTextoActiva]}>{op}</Text>
                    {activa && <Ionicons name="checkmark" size={16} color={colors.yellow} />}
                  </Pressable>
                );
              })}
            </ScrollView>
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  campo: {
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
  valor: { flex: 1, fontFamily: fontFamily.bodyMedium, fontSize: 14, color: colors.text },
  overlay: { flex: 1, backgroundColor: colors.overlay, justifyContent: "flex-end" },
  hoja: {
    backgroundColor: colors.bgSoft,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border,
    paddingBottom: spacing.xxl,
    maxHeight: "70%",
  },
  asa: { alignSelf: "center", width: 40, height: 4, borderRadius: 2, backgroundColor: "rgba(255,255,255,0.2)", marginTop: spacing.md, marginBottom: spacing.sm },
  titulo: { fontFamily: fontFamily.headingMedium, fontSize: 15, color: colors.text, paddingHorizontal: spacing.lg, marginBottom: spacing.sm },
  lista: { paddingHorizontal: spacing.lg },
  opcion: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingVertical: 12, paddingHorizontal: 12, borderRadius: radius.md },
  opcionTexto: { fontFamily: fontFamily.bodyMedium, fontSize: 14, color: colors.textMuted },
  opcionTextoActiva: { fontFamily: fontFamily.bodyBold, color: colors.yellow },
});
