import { useState } from "react";
import { Alert, ScrollView, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { AppButton } from "@/components/app-button";
import { GlassCard } from "@/components/glass-card";
import { OptionRow } from "@/components/option-row";
import { ScreenHeader } from "@/components/screen-header";
import { cerrarSesion, useAppDispatch, useAppSelector } from "@/store";
import { colors, fontFamily, radius, spacing } from "@/theme";

export default function PerfilScreen() {
  const dispatch = useAppDispatch();
  const usuario = useAppSelector((s) => s.auth.usuario);
  const [notificaciones, setNotificaciones] = useState(true);

  const proximamente = () => Alert.alert("Próximamente", "Esta función estará disponible muy pronto.");

  const confirmarSalir = () =>
    Alert.alert("Cerrar sesión", "¿Seguro que quieres salir de tu cuenta?", [
      { text: "Cancelar", style: "cancel" },
      { text: "Salir", style: "destructive", onPress: () => dispatch(cerrarSesion()) },
    ]);

  return (
    <View style={styles.pantalla}>
      <ScreenHeader titulo="Mi perfil" />

      <ScrollView contentContainerStyle={styles.contenido} showsVerticalScrollIndicator={false}>
        {/* Tarjeta de usuario */}
        <GlassCard style={styles.usuarioCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarTexto}>{usuario.nombre.charAt(0).toUpperCase()}</Text>
          </View>
          <View style={styles.usuarioInfo}>
            <Text style={styles.usuarioNombre} numberOfLines={1}>{usuario.nombre}</Text>
            <Text style={styles.usuarioRol}>{usuario.rol}</Text>
          </View>
          <View style={styles.verificado}>
            <Ionicons name="checkmark-circle" size={13} color={colors.greenBright} />
            <Text style={styles.verificadoTexto}>Verificado</Text>
          </View>
        </GlassCard>

        {/* Cuenta */}
        <Text style={styles.seccion}>CUENTA</Text>
        <GlassCard style={styles.grupo}>
          <OptionRow icono="receipt-outline" etiqueta="Mis pedidos" onPress={proximamente} />
          <OptionRow icono="location-outline" etiqueta="Mis direcciones" onPress={proximamente} />
          <OptionRow icono="card-outline" etiqueta="Métodos de pago" onPress={proximamente} />
        </GlassCard>

        {/* App */}
        <Text style={styles.seccion}>APP</Text>
        <GlassCard style={styles.grupo}>
          <OptionRow
            icono="notifications-outline"
            etiqueta="Notificaciones push"
            switchValor={notificaciones}
            onSwitch={setNotificaciones}
          />
          <OptionRow icono="cash-outline" etiqueta="Moneda" valor="USD · Bs (doble)" />
          <OptionRow icono="language-outline" etiqueta="Idioma" valor="Español" onPress={proximamente} />
          <OptionRow icono="information-circle-outline" etiqueta="Acerca de la app" valor="v1.0.0" onPress={proximamente} />
          <OptionRow icono="document-text-outline" etiqueta="Términos y condiciones" onPress={proximamente} />
        </GlassCard>

        <AppButton titulo="CERRAR SESIÓN" variant="danger" onPress={confirmarSalir} style={styles.salir} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  pantalla: { flex: 1, backgroundColor: colors.bg },
  contenido: { paddingHorizontal: spacing.lg, paddingBottom: spacing.xxl, gap: spacing.md },
  usuarioCard: { flexDirection: "row", alignItems: "center", gap: spacing.md },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: colors.yellow,
    borderColor: colors.yellowSoft,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarTexto: { fontFamily: fontFamily.bodyExtraBold, fontSize: 22, color: colors.ink },
  usuarioInfo: { flex: 1, gap: 2 },
  usuarioNombre: { fontFamily: fontFamily.heading, fontSize: 18, color: colors.text },
  usuarioRol: { fontFamily: fontFamily.bodyMedium, fontSize: 13, color: colors.textMuted },
  verificado: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "rgba(34,197,94,0.12)",
    borderColor: "rgba(34,197,94,0.3)",
    borderWidth: 1,
    borderRadius: radius.pill,
    paddingVertical: 4,
    paddingHorizontal: 10,
    overflow: "hidden",
  },
  verificadoTexto: { fontFamily: fontFamily.bodyBold, fontSize: 10, color: colors.greenBright },
  seccion: { fontFamily: fontFamily.bodyExtraBold, fontSize: 11, color: colors.textSoft, letterSpacing: 1.6, marginTop: spacing.xs },
  grupo: { paddingVertical: spacing.sm, gap: 2 },
  salir: { marginTop: spacing.lg },
});
