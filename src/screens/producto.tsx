import { Fragment, useState } from "react";
import { Alert, ScrollView, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";

import { AppButton } from "@/components/app-button";
import { GlassCard } from "@/components/glass-card";
import { ScreenHeader } from "@/components/screen-header";
import { Stepper } from "@/components/stepper";
import { PRODUCTOS, aUsd, aBs } from "@/data/mock";
import type { RootStackParams } from "@/navigation/app-navigator";
import { agregar, useAppDispatch } from "@/store";
import { colors, fontFamily, radius, spacing } from "@/theme";

type Props = NativeStackScreenProps<RootStackParams, "Producto">;

const MAX_CANTIDAD = 10;

export default function ProductoScreen({ navigation, route }: Props) {
  const dispatch = useAppDispatch();
  const producto = PRODUCTOS.find((p) => p.id === route.params.id);
  const [cantidad, setCantidad] = useState(1);

  if (!producto) {
    return (
      <View style={styles.pantalla}>
        <ScreenHeader titulo="Producto" alVolver={() => navigation.goBack()} />
        <View style={styles.vacio}>
          <Ionicons name="help-circle-outline" size={56} color={colors.textSoft} />
          <Text style={styles.vacioTexto}>Producto no encontrado.</Text>
          <AppButton titulo="VOLVER" onPress={() => navigation.goBack()} style={{ marginTop: spacing.lg }} />
        </View>
      </View>
    );
  }

  const disponible = producto.stock > 0;
  const max = Math.min(MAX_CANTIDAD, producto.stock);
  const especificaciones = Object.entries(producto.specs);

  const agregarAlCarrito = () => {
    for (let i = 0; i < cantidad; i += 1) dispatch(agregar(producto.id));
    Alert.alert(
      "Producto agregado",
      cantidad === 1
        ? `${producto.nombre} se añadió al carrito.`
        : `${cantidad} × ${producto.nombre} se añadieron al carrito.`,
    );
  };

  return (
    <View style={styles.pantalla}>
      <ScreenHeader titulo={producto.nombre} alVolver={() => navigation.goBack()} />

      <ScrollView contentContainerStyle={styles.contenido} showsVerticalScrollIndicator={false}>
        {/* Visual + badge de stock */}
        <View style={styles.visual}>
          {producto.stock > 0 && producto.stock <= 5 && (
            <View style={[styles.stockBadge, styles.stockBadgePos]}>
              <Text style={styles.stockTexto}>Pocas unidades</Text>
            </View>
          )}
          <Ionicons name={producto.icono as keyof typeof Ionicons.glyphMap} size={72} color="rgba(243,197,0,0.75)" />
        </View>

        {/* Marca · clase + precios doble moneda */}
        <View style={styles.encabezado}>
          <View style={styles.encabezadoIzq}>
            <Text style={styles.subtitulo}>{producto.marca} · {producto.clase}</Text>
            <Text style={[styles.stock, { color: disponible ? colors.greenBright : colors.redBright }]}>
              {disponible ? `Stock disponible: ${producto.stock}` : "Agotado"}
            </Text>
          </View>
          <View style={styles.precios}>
            <Text style={styles.precio}>{aUsd(producto.precioUsd)}</Text>
            <Text style={styles.precioBs}>{aBs(producto.precioUsd)}</Text>
          </View>
        </View>

        {/* Especificaciones (estilo checkout) */}
        <GlassCard style={styles.tarjeta}>
          <Text style={styles.seccion}>ESPECIFICACIONES</Text>
          {especificaciones.map(([clave, valor], i) => (
            <Fragment key={clave}>
              <View style={styles.fila}>
                <Text style={styles.filaLabel}>{clave}</Text>
                <Text style={styles.filaValor}>{valor}</Text>
              </View>
              {i < especificaciones.length - 1 && <View style={styles.divisor} />}
            </Fragment>
          ))}
          <View style={styles.nota}>
            <Text style={styles.notaTexto}>{producto.descripcion}</Text>
          </View>
        </GlassCard>

        {/* Cantidad + agregar */}
        {disponible ? (
          <GlassCard style={styles.tarjeta}>
            <Text style={styles.seccion}>AGREGAR AL CARRITO</Text>
            <View style={styles.cantidadFila}>
              <Text style={styles.cantidadLabel}>Cantidad</Text>
              <Stepper cantidad={cantidad} onChange={(n) => setCantidad(Math.max(1, Math.min(max, n)))} />
            </View>
            <Text style={[styles.maxHint, { alignSelf: "flex-end" }]}>Máx {max} unidades</Text>
            <AppButton titulo="AGREGAR AL CARRITO" onPress={agregarAlCarrito} />
          </GlassCard>
        ) : (
          <GlassCard style={styles.tarjeta}>
            <Text style={styles.seccion}>AGREGAR AL CARRITO</Text>
            <View style={styles.nota}>
              <Text style={styles.notaTexto}>Este producto está agotado actualmente.</Text>
            </View>
            <AppButton titulo="AGOTADO" disabled />
          </GlassCard>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  pantalla: { flex: 1, backgroundColor: colors.bg },
  contenido: { paddingHorizontal: spacing.lg, paddingBottom: spacing.xxl, gap: spacing.md },
  vacio: { flex: 1, alignItems: "center", justifyContent: "center", gap: spacing.sm, paddingHorizontal: spacing.xl },
  vacioTexto: { fontFamily: fontFamily.bodyMedium, fontSize: 13, color: colors.textMuted, textAlign: "center" },
  visual: {
    position: "relative",
    height: 180,
    borderRadius: radius.xl,
    backgroundColor: "rgba(243,197,0,0.06)",
    borderColor: "rgba(243,197,0,0.12)",
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  stockBadgePos: { position: "absolute", top: spacing.md, left: spacing.md },
  stockBadge: { alignSelf: "flex-start", backgroundColor: "rgba(180,83,9,0.15)", borderColor: colors.amber, borderWidth: 1, borderRadius: radius.pill, paddingVertical: 2, paddingHorizontal: 8, overflow: "hidden" },
  stockTexto: { fontFamily: fontFamily.bodyBold, fontSize: 9, color: colors.amber, letterSpacing: 0.3 },
  encabezado: { flexDirection: "row", alignItems: "flex-start", gap: spacing.md },
  encabezadoIzq: { flex: 1, gap: 4 },
  subtitulo: { fontFamily: fontFamily.bodyMedium, fontSize: 13, color: colors.textMuted },
  stock: { fontFamily: fontFamily.bodyBold, fontSize: 12 },
  precios: { alignItems: "flex-end", gap: 2 },
  precio: { fontFamily: fontFamily.heading, fontSize: 22, color: colors.yellow },
  precioBs: { fontFamily: fontFamily.bodyMedium, fontSize: 12, color: colors.textMuted },
  tarjeta: { gap: spacing.md },
  seccion: { fontFamily: fontFamily.bodyExtraBold, fontSize: 11, letterSpacing: 1.2, color: colors.textMuted },
  fila: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: spacing.md },
  filaLabel: { flex: 1, fontFamily: fontFamily.bodyMedium, fontSize: 13, color: colors.textMuted },
  filaValor: { flex: 1, fontFamily: fontFamily.bodyBold, fontSize: 13, color: colors.text, textAlign: "right" },
  divisor: { height: 1, backgroundColor: colors.border },
  nota: { backgroundColor: "rgba(243,197,0,0.1)", borderLeftWidth: 3, borderLeftColor: colors.yellow, borderRadius: radius.sm, padding: spacing.md },
  notaTexto: { fontFamily: fontFamily.bodyMedium, fontSize: 12, color: colors.yellowSoft },
  cantidadFila: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  cantidadLabel: { fontFamily: fontFamily.bodyMedium, fontSize: 13, color: colors.textMuted },
  maxHint: { fontFamily: fontFamily.bodyMedium, fontSize: 10, color: colors.textSoft, marginTop: -6 },
});
