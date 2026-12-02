import { Alert, ScrollView, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { CompositeScreenProps } from "@react-navigation/native";
import type { BottomTabScreenProps } from "@react-navigation/bottom-tabs";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";

import { AppButton } from "@/components/app-button";
import { GlassCard } from "@/components/glass-card";
import { ScreenHeader } from "@/components/screen-header";
import { Stepper } from "@/components/stepper";
import { aUsd, aBs, tasas } from "@/data/mock";
import type { RootStackParams, TabsParams } from "@/navigation/app-navigator";
import { cambiarCantidad, eliminar, seleccionarItems, seleccionarTotalUsd, vaciar, useAppDispatch, useAppSelector } from "@/store";
import { colors, fontFamily, radius, spacing } from "@/theme";

type Props = CompositeScreenProps<
  BottomTabScreenProps<TabsParams, "Carrito">,
  NativeStackScreenProps<RootStackParams>
>;

export default function CarritoScreen({ navigation }: Props) {
  const dispatch = useAppDispatch();
  const items = useAppSelector(seleccionarItems);
  const totalUsd = useAppSelector(seleccionarTotalUsd);

  const confirmarVaciar = () =>
    Alert.alert("Vaciar carrito", "¿Seguro que quieres eliminar todos los productos?", [
      { text: "Cancelar", style: "cancel" },
      { text: "Vaciar", style: "destructive", onPress: () => dispatch(vaciar()) },
    ]);

  return (
    <View style={styles.pantalla}>
      <ScreenHeader
        titulo="Mi carrito"
        right={
          items.length > 0 ? (
            <View style={styles.contadorPill}>
              <Text style={styles.contadorTexto}>
                {items.reduce((a, i) => a + i.cantidad, 0)} productos
              </Text>
            </View>
          ) : undefined
        }
      />

      {items.length === 0 ? (
        <View style={styles.vacio}>
          <Ionicons name="cart-outline" size={56} color={colors.textSoft} />
          <Text style={styles.vacioTitulo}>Tu carrito está vacío</Text>
          <Text style={styles.vacioTexto}>Explora el catálogo y agrega productos.</Text>
          <AppButton titulo="IR AL CATÁLOGO" onPress={() => navigation.navigate("Catalogo")} style={{ marginTop: spacing.lg }} />
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.contenido} showsVerticalScrollIndicator={false}>
          {items.map(({ producto, cantidad }) => (
            <GlassCard key={producto.id} style={styles.item}>
              <View style={styles.thumb}>
                <Ionicons name={producto.icono as keyof typeof Ionicons.glyphMap} size={26} color="rgba(243,197,0,0.8)" />
              </View>
              <View style={styles.info}>
                <Text style={styles.nombre} numberOfLines={1}>{producto.nombre}</Text>
                <Text style={styles.marca}>{producto.marca}</Text>
                <Text style={styles.precio}>{aUsd(producto.precioUsd)} · {aBs(producto.precioUsd)}</Text>
              </View>
              <View style={styles.derecha}>
                <Stepper cantidad={cantidad} onChange={(n) => dispatch(cambiarCantidad({ productoId: producto.id, cantidad: n }))} />
                <View style={styles.filaMini}>
                  <Text style={styles.mini}>
                    {aUsd(producto.precioUsd * cantidad)} · Bs {Math.round(producto.precioUsd * cantidad * tasas.oficial).toLocaleString("es-VE")}
                  </Text>
                </View>
                <View style={styles.filaMini}>
                  <Text style={styles.mini}>Máx {Math.min(10, producto.stock)}</Text>
                </View>
              </View>
              <View style={styles.colAcciones}>
                <Ionicons
                  name="trash-outline"
                  size={20}
                  color={colors.redBright}
                  onPress={() => dispatch(eliminar(producto.id))}
                />
              </View>
            </GlassCard>
          ))}

          <View style={styles.nota}>
            <Ionicons name="information-circle-outline" size={14} color={colors.textSoft} />
            <Text style={styles.notaTexto}>Los precios en Bs se calculan al momento del pago.</Text>
          </View>

          <GlassCard style={styles.totales}>
            <View style={styles.totalFila}>
              <Text style={styles.totalLabel}>Subtotal (USD)</Text>
              <Text style={styles.totalValor}>{aUsd(totalUsd)}</Text>
            </View>
            <View style={styles.totalFila}>
              <Text style={styles.totalLabel}>Subtotal (Bs)</Text>
              <Text style={[styles.totalValor, { color: colors.yellow }]}>
                Bs {Math.round(totalUsd * tasas.oficial).toLocaleString("es-VE")}
              </Text>
            </View>
            <View style={styles.totalFila}>
              <Text style={styles.totalLabel}>Tasa oficial</Text>
              <Text style={styles.totalTasa}>1 USD = Bs {tasas.oficial.toFixed(2).replace(".", ",")}</Text>
            </View>
          </GlassCard>

          <View style={styles.acciones}>
            <AppButton titulo="Vaciar" variant="ghost" onPress={confirmarVaciar} style={styles.accion} />
            <AppButton titulo="PROCEDER AL PAGO" onPress={() => navigation.navigate("Checkout")} style={styles.accion} />
          </View>
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  pantalla: { flex: 1, backgroundColor: colors.bg },
  contenido: { paddingHorizontal: spacing.lg, paddingBottom: spacing.xxl, gap: spacing.md },
  contadorPill: { backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, borderRadius: radius.pill, paddingVertical: 5, paddingHorizontal: 12, overflow: "hidden" },
  contadorTexto: { fontFamily: fontFamily.bodyMedium, fontSize: 11, color: colors.textMuted },
  vacio: { flex: 1, alignItems: "center", justifyContent: "center", gap: spacing.sm, paddingHorizontal: spacing.xl },
  vacioTitulo: { fontFamily: fontFamily.heading, fontSize: 20, color: colors.text },
  vacioTexto: { fontFamily: fontFamily.bodyMedium, fontSize: 13, color: colors.textMuted, textAlign: "center" },
  item: { flexDirection: "row", alignItems: "center", gap: spacing.md, padding: 12 },
  thumb: {
    width: 56,
    height: 56,
    borderRadius: radius.md,
    backgroundColor: "rgba(243,197,0,0.06)",
    borderColor: "rgba(243,197,0,0.12)",
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  info: { flex: 1, gap: 2 },
  nombre: { fontFamily: fontFamily.bodyBold, fontSize: 14, color: colors.text },
  marca: { fontFamily: fontFamily.bodyMedium, fontSize: 11, color: colors.textMuted },
  precio: { fontFamily: fontFamily.bodyBold, fontSize: 12, color: colors.yellow },
  derecha: { alignItems: "center", gap: 4 },
  filaMini: { alignItems: "center" },
  mini: { fontFamily: fontFamily.bodyMedium, fontSize: 9, color: colors.textSoft },
  colAcciones: { justifyContent: "center" },
  nota: { flexDirection: "row", alignItems: "center", gap: 6 },
  notaTexto: { flex: 1, fontFamily: fontFamily.bodyMedium, fontSize: 11, color: colors.textSoft },
  totales: { borderTopWidth: 2, borderTopColor: colors.yellow, gap: spacing.sm, paddingTop: spacing.md },
  totalFila: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  totalLabel: { fontFamily: fontFamily.bodyMedium, fontSize: 13, color: colors.textMuted },
  totalValor: { fontFamily: fontFamily.heading, fontSize: 16, color: colors.text },
  totalTasa: { fontFamily: fontFamily.bodyMedium, fontSize: 11, color: colors.textSoft },
  acciones: { flexDirection: "row", gap: spacing.md },
  accion: { flex: 1 },
});
