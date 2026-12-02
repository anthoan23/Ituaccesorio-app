import { useEffect } from "react";
import { KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Field } from "@/components/field";
import { AppButton } from "@/components/app-button";
import { GlassCard } from "@/components/glass-card";
import type { RootStackParams } from "@/navigation/app-navigator";
import { iniciarSesion, limpiarMensaje, useAppDispatch, useAppSelector } from "@/store";
import { colors, fontFamily, radius, spacing } from "@/theme";

type Props = NativeStackScreenProps<RootStackParams, "Login">;

export default function LoginScreen({ navigation }: Props) {
  const dispatch = useAppDispatch();
  const mensaje = useAppSelector((s) => s.auth.mensaje);

  useEffect(() => {
    if (mensaje) {
      const t = setTimeout(() => dispatch(limpiarMensaje()), 4000);
      return () => clearTimeout(t);
    }
  }, [mensaje, dispatch]);

  return (
    <KeyboardAvoidingView style={styles.pantalla} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <View style={styles.glow} />

      {/* Marca */}
      <View style={styles.marca}>
        <View style={styles.logo}>
          <Text style={styles.logoTexto}>ITU</Text>
        </View>
        <Text style={styles.nombreMarca}>ITUACCESORIO</Text>
      </View>

      <Text style={styles.eyebrow}>BIENVENIDO</Text>
      <Text style={styles.titulo}>Inicia sesión</Text>

      <GlassCard style={styles.tarjeta}>
        <Field label="Usuario" icono="person-outline" placeholder="Tu usuario" autoCapitalize="none" />
        <Field label="Contraseña" icono="lock-closed-outline" placeholder="••••••••" secureTextEntry />

        {mensaje && (
          <View style={styles.exito}>
            <Ionicons name="checkmark-circle" size={16} color={colors.greenBright} />
            <Text style={styles.exitoTexto}>{mensaje}</Text>
          </View>
        )}

        <AppButton titulo="INICIAR SESIÓN" onPress={() => dispatch(iniciarSesion())} />
      </GlassCard>

      <Pressable hitSlop={8} onPress={() => navigation.navigate("RegistroPaso1")}>
        <Text style={styles.crearCuenta}>Crear una cuenta nueva</Text>
      </Pressable>

      <Text style={styles.pie}>Ituaccesorio · Tu tienda de confianza</Text>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  pantalla: { flex: 1, backgroundColor: colors.bg, paddingHorizontal: spacing.xl },
  glow: {
    position: "absolute",
    top: -160,
    alignSelf: "center",
    width: 420,
    height: 420,
    borderRadius: 210,
    backgroundColor: "rgba(243,197,0,0.10)",
  },
  marca: { alignItems: "center", marginTop: 88, gap: spacing.sm },
  logo: {
    width: 72,
    height: 72,
    borderRadius: radius.xl,
    backgroundColor: colors.yellow,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: colors.yellow,
    shadowOpacity: 0.35,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
  },
  logoTexto: { fontFamily: fontFamily.heading, fontSize: 22, color: colors.ink },
  nombreMarca: { fontFamily: fontFamily.heading, fontSize: 15, color: colors.text, letterSpacing: 3 },
  eyebrow: { fontFamily: fontFamily.bodyExtraBold, fontSize: 11, letterSpacing: 1.6, color: colors.textMuted, textAlign: "center", marginTop: spacing.xl },
  titulo: { fontFamily: fontFamily.heading, fontSize: 26, color: colors.text, textAlign: "center", marginTop: 4, marginBottom: spacing.lg },
  tarjeta: { gap: spacing.lg },
  exito: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    backgroundColor: "rgba(34,197,94,0.1)",
    borderLeftWidth: 3,
    borderLeftColor: colors.greenBright,
    borderRadius: radius.sm,
    padding: spacing.md,
  },
  exitoTexto: { flex: 1, fontFamily: fontFamily.bodyMedium, fontSize: 12, color: colors.greenBright },
  crearCuenta: { fontFamily: fontFamily.bodyBold, fontSize: 14, color: "rgba(255,255,255,0.82)", textAlign: "center", marginTop: spacing.xl, textDecorationLine: "underline" },
  pie: { fontFamily: fontFamily.bodyMedium, fontSize: 11, color: colors.textSoft, textAlign: "center", marginTop: spacing.xxl },
});
