import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";

import { AppButton } from "@/components/app-button";
import { GlassCard } from "@/components/glass-card";
import { METODOS_PAGO, aUsd, soloBs } from "@/data/mock";
import type { RootStackParams } from "@/navigation/app-navigator";
import { colors, fontFamily, radius, spacing } from "@/theme";

type Props = NativeStackScreenProps<RootStackParams, "PagoExitoso">;

export default function PagoExitosoScreen({ route, navigation }: Props) {
  const factura = route.params?.factura ?? "FAC-000000";
  const montoUsd = route.params?.montoUsd ?? 0;
  const metodo = METODOS_PAGO[0];

  return (
    <View style={styles.pantalla}>
      <View style={styles.contenido}>
        {/* Badge de éxito */}
        <View style={styles.badge}>
          <Ionicons name="checkmark" size={48} color="#FFFFFF" />
        </View>

        <View style={styles.filaTitulo}>
          <Text style={styles.titulo}>¡Pago registrado!</Text>
          <View style={styles.punto} />
        </View>
        <Text style={styles.subtitulo}>
          Tu compra fue enviada a validación. Te notificaremos cuando sea aprobada.
        </Text>

        <GlassCard style={styles.tarjeta}>
          <View style={styles.fila}>
            <Text style={styles.label}>FACTURA</Text>
            <Text style={styles.valor}>{factura}</Text>
          </View>
          <View style={styles.fila}>
            <Text style={styles.label}>MÉTODO DE PAGO</Text>
            <View style={styles.chip}>
              <Text style={styles.chipTexto}>{metodo.etiqueta.toUpperCase()}</Text>
            </View>
          </View>
          <View style={styles.fila}>
            <Text style={styles.label}>ESTADO</Text>
            <View style={[styles.chip, styles.chipPendiente]}>
              <Text style={[styles.chipTexto, styles.chipTextoPendiente]}>PENDIENTE</Text>
            </View>
          </View>
          <View style={styles.fila}>
            <Text style={styles.label}>TOTAL</Text>
            <Text style={styles.total}>{aUsd(montoUsd)} · {soloBs(montoUsd)}</Text>
          </View>
          <Text style={styles.nota}>Recibirás la confirmación por notificación.</Text>
        </GlassCard>

        <AppButton titulo="VOLVER AL CATÁLOGO" onPress={() => navigation.navigate("Tabs", { screen: "Catalogo" })} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  pantalla: { flex: 1, backgroundColor: colors.bg },
  contenido: { flex: 1, alignItems: "center", justifyContent: "center", gap: spacing.md, paddingHorizontal: spacing.xl },
  badge: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: "rgba(34,197,94,0.15)",
    borderColor: "rgba(34,197,94,0.4)",
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: colors.greenBright,
    shadowOpacity: 0.3,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
  },
  filaTitulo: { flexDirection: "row", alignItems: "center", gap: 6 },
  titulo: { fontFamily: fontFamily.heading, fontSize: 26, color: colors.text },
  punto: { width: 7, height: 7, borderRadius: 4, backgroundColor: colors.yellow },
  subtitulo: { fontFamily: fontFamily.bodyMedium, fontSize: 14, color: colors.textMuted, textAlign: "center", maxWidth: 300 },
  tarjeta: { alignSelf: "stretch", gap: spacing.md, marginTop: spacing.md },
  fila: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  label: { fontFamily: fontFamily.bodyExtraBold, fontSize: 10, letterSpacing: 1.2, color: colors.textMuted },
  valor: { fontFamily: fontFamily.bodyBold, fontSize: 14, color: colors.text },
  chip: { backgroundColor: "rgba(243,197,0,0.15)", borderColor: "rgba(243,197,0,0.3)", borderWidth: 1, borderRadius: radius.pill, paddingVertical: 3, paddingHorizontal: 10, overflow: "hidden" },
  chipTexto: { fontFamily: fontFamily.bodyBold, fontSize: 10, color: colors.yellowSoft, letterSpacing: 0.4 },
  chipPendiente: { backgroundColor: "rgba(255,193,7,0.2)", borderColor: "#FFC107" },
  chipTextoPendiente: { color: "#FFC107" },
  total: { fontFamily: fontFamily.heading, fontSize: 16, color: colors.yellow },
  nota: { fontFamily: fontFamily.bodyMedium, fontSize: 10, color: colors.textSoft },
});
