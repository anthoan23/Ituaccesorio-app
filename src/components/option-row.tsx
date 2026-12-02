import { Pressable, StyleSheet, Switch, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { colors, fontFamily, radius, spacing } from "@/theme";

type Props = {
  icono: keyof typeof Ionicons.glyphMap;
  etiqueta: string;
  /** Texto informativo a la derecha (ej. "Español", "v1.0.0"). */
  valor?: string;
  destructivo?: boolean;
  /** Si se pasa, la fila es presionable y muestra un chevron. */
  onPress?: () => void;
  /** Si se pasan, la fila muestra un Switch en vez de chevron. */
  switchValor?: boolean;
  onSwitch?: (valor: boolean) => void;
};

/** Fila de opción para listas de ajustes: ícono glass + etiqueta + valor/chevron/Switch. */
export function OptionRow({ icono, etiqueta, valor, destructivo, onPress, switchValor, onSwitch }: Props) {
  const contenido = (
    <>
      <View style={[styles.icono, destructivo && styles.iconoRojo]}>
        <Ionicons name={icono} size={18} color={destructivo ? colors.redBright : "rgba(243,197,0,0.8)"} />
      </View>
      <Text style={[styles.etiqueta, destructivo && styles.etiquetaRoja]}>{etiqueta}</Text>
      <View style={styles.derecha}>
        {onSwitch ? (
          <Switch
            value={switchValor}
            onValueChange={onSwitch}
            trackColor={{ false: colors.surfaceStrong, true: colors.yellow }}
            thumbColor={switchValor ? colors.ink : colors.text}
            ios_backgroundColor={colors.surfaceStrong}
          />
        ) : (
          <>
            {valor ? <Text style={styles.valor}>{valor}</Text> : null}
            {onPress ? <Ionicons name="chevron-forward" size={16} color={colors.textSoft} /> : null}
          </>
        )}
      </View>
    </>
  );

  if (onPress) {
    return (
      <Pressable onPress={onPress} style={({ pressed }) => [styles.fila, pressed && styles.presionada]}>
        {contenido}
      </Pressable>
    );
  }
  return <View style={styles.fila}>{contenido}</View>;
}

const styles = StyleSheet.create({
  fila: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    paddingVertical: 10,
  },
  presionada: { opacity: 0.7 },
  icono: {
    width: 36,
    height: 36,
    borderRadius: radius.sm,
    backgroundColor: "rgba(243,197,0,0.06)",
    borderColor: "rgba(243,197,0,0.12)",
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  iconoRojo: {
    backgroundColor: "rgba(255,59,48,0.08)",
    borderColor: "rgba(255,59,48,0.2)",
  },
  etiqueta: { flex: 1, fontFamily: fontFamily.bodyBold, fontSize: 14, color: colors.text },
  etiquetaRoja: { color: colors.redBright },
  derecha: { flexDirection: "row", alignItems: "center", gap: 6 },
  valor: { fontFamily: fontFamily.bodyMedium, fontSize: 13, color: colors.textMuted },
});
