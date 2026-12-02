import { StyleSheet, Text, View } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";

import { Field } from "@/components/field";
import { AppButton } from "@/components/app-button";
import { GlassCard } from "@/components/glass-card";
import { ScreenHeader } from "@/components/screen-header";
import type { RootStackParams } from "@/navigation/app-navigator";
import { colors, fontFamily, radius, spacing } from "@/theme";

type Props = NativeStackScreenProps<RootStackParams, "RegistroPaso1">;

export default function RegistroPaso1Screen({ navigation }: Props) {
  return (
    <View style={styles.pantalla}>
      <ScreenHeader titulo="Crear cuenta" alVolver={() => navigation.goBack()} />
      <View style={styles.pasos}>
        <View style={[styles.paso, styles.pasoActivo]}>
          <Text style={[styles.pasoTexto, styles.pasoTextoActivo]}>1. Cuenta</Text>
        </View>
        <Text style={styles.flecha}>›</Text>
        <View style={styles.paso}>
          <Text style={styles.pasoTexto}>2. Datos personales</Text>
        </View>
      </View>
      <Text style={styles.subtitulo}>Paso 1 de 2 — Datos de acceso</Text>

      <GlassCard style={styles.tarjeta}>
        <Field label="Usuario" icono="person-outline" placeholder="Máximo 15 caracteres" autoCapitalize="none" />
        <Field label="Cédula" icono="id-card-outline" placeholder="Ej: 12345678" keyboardType="number-pad" />
        <Field label="Contraseña" icono="lock-closed-outline" placeholder="Mínimo 6 caracteres" secureTextEntry />
        <Field label="Confirmar contraseña" icono="lock-closed-outline" placeholder="Repite tu contraseña" secureTextEntry />
        <Text style={styles.hint}>Tu contraseña debe tener al menos 6 caracteres.</Text>

        <AppButton titulo="CONTINUAR" onPress={() => navigation.navigate("RegistroPaso2")} />
      </GlassCard>
    </View>
  );
}

const styles = StyleSheet.create({
  pantalla: { flex: 1, backgroundColor: colors.bg, paddingHorizontal: spacing.lg },
  pasos: { flexDirection: "row", alignItems: "center", gap: spacing.sm, paddingHorizontal: spacing.lg, marginTop: spacing.md },
  paso: { backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, borderRadius: radius.pill, paddingVertical: 6, paddingHorizontal: 12, overflow: "hidden" },
  pasoActivo: { backgroundColor: colors.yellow, borderColor: colors.yellow },
  pasoTexto: { fontFamily: fontFamily.bodyBold, fontSize: 11, color: colors.textMuted },
  pasoTextoActivo: { color: colors.ink },
  flecha: { color: colors.textSoft, fontSize: 14 },
  subtitulo: { fontFamily: fontFamily.bodyMedium, fontSize: 13, color: colors.textMuted, paddingHorizontal: spacing.lg, marginTop: spacing.md, marginBottom: spacing.md },
  tarjeta: { gap: spacing.lg },
  hint: { fontFamily: fontFamily.bodyMedium, fontSize: 11, color: colors.textSoft },
});
