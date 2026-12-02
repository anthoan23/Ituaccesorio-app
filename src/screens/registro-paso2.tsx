import { StyleSheet, Text, View } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";

import { Field } from "@/components/field";
import { AppButton } from "@/components/app-button";
import { GlassCard } from "@/components/glass-card";
import { ScreenHeader } from "@/components/screen-header";
import type { RootStackParams } from "@/navigation/app-navigator";
import { registrarCuenta, useAppDispatch } from "@/store";
import { colors, fontFamily, radius, spacing } from "@/theme";

type Props = NativeStackScreenProps<RootStackParams, "RegistroPaso2">;

export default function RegistroPaso2Screen({ navigation }: Props) {
  const dispatch = useAppDispatch();

  const finalizar = () => {
    dispatch(registrarCuenta("Cuenta creada. Completa ahora tus datos personales."));
    navigation.popToTop();
  };

  return (
    <View style={styles.pantalla}>
      <ScreenHeader titulo="Datos personales" alVolver={() => navigation.goBack()} />
      <View style={styles.pasos}>
        <View style={styles.paso}>
          <Text style={styles.pasoTexto}>1. Cuenta ✓</Text>
        </View>
        <Text style={styles.flecha}>›</Text>
        <View style={[styles.paso, styles.pasoActivo]}>
          <Text style={[styles.pasoTexto, styles.pasoTextoActivo]}>2. Datos personales</Text>
        </View>
      </View>
      <Text style={styles.subtitulo}>Paso 2 de 2 — Completa tu perfil</Text>

      <GlassCard style={styles.tarjeta}>
        <Field label="Nombre" icono="person-outline" placeholder="Tu nombre" />
        <Field label="Apellido" icono="people-outline" placeholder="Tu apellido" />
        <Field label="Celular" icono="call-outline" placeholder="11 dígitos · Ej: 04141234567" keyboardType="phone-pad" />
        <Field label="Correo" icono="mail-outline" placeholder="tucorreo@ejemplo.com" opcional keyboardType="email-address" autoCapitalize="none" />
        <Field label="Dirección" icono="location-outline" placeholder="Opcional" opcional />

        <View style={styles.nota}>
          <Text style={styles.notaTexto}>Tipo de cliente asignado por defecto: Persona Natural.</Text>
        </View>

        <View style={styles.acciones}>
          <AppButton titulo="Volver" variant="ghost" onPress={() => navigation.goBack()} style={styles.accion} />
          <AppButton titulo="FINALIZAR REGISTRO" onPress={finalizar} style={styles.accion} />
        </View>
      </GlassCard>
    </View>
  );
}

const styles = StyleSheet.create({
  pantalla: { flex: 1, backgroundColor: colors.bg, paddingHorizontal: spacing.lg },
  pasos: { flexDirection: "row", alignItems: "center", gap: spacing.sm, paddingHorizontal: spacing.lg, marginTop: spacing.md },
  paso: { backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, borderRadius: radius.pill, paddingVertical: 6, paddingHorizontal: 12, overflow: "hidden" },
  pasoActivo: { backgroundColor: colors.yellow, borderColor: colors.yellow },
  pasoTexto: { fontFamily: fontFamily.bodyBold, fontSize: 11, color: colors.greenBright },
  pasoTextoActivo: { color: colors.ink },
  flecha: { color: colors.textSoft, fontSize: 14 },
  subtitulo: { fontFamily: fontFamily.bodyMedium, fontSize: 13, color: colors.textMuted, paddingHorizontal: spacing.lg, marginTop: spacing.md, marginBottom: spacing.md },
  tarjeta: { gap: spacing.lg },
  nota: {
    backgroundColor: "rgba(243,197,0,0.1)",
    borderLeftWidth: 3,
    borderLeftColor: colors.yellow,
    borderRadius: radius.sm,
    padding: spacing.md,
  },
  notaTexto: { fontFamily: fontFamily.bodyMedium, fontSize: 12, color: colors.yellowSoft },
  acciones: { flexDirection: "row", gap: spacing.md },
  accion: { flex: 1 },
});
