import { useState } from "react";
import { Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";

import { AppButton } from "@/components/app-button";
import { GlassCard } from "@/components/glass-card";
import { ScreenHeader } from "@/components/screen-header";
import { METODOS_PAGO, aUsd, aBs, type MetodoPago } from "@/data/mock";
import type { RootStackParams } from "@/navigation/app-navigator";
import { seleccionarItems, seleccionarTotalUsd, vaciar, useAppDispatch, useAppSelector } from "@/store";
import { colors, fontFamily, radius, spacing } from "@/theme";

type Props = NativeStackScreenProps<RootStackParams, "Checkout">;

const FECHA_HOY = new Date().toLocaleDateString("es-VE", { day: "2-digit", month: "2-digit", year: "numeric" });

export default function CheckoutScreen({ navigation }: Props) {
  const dispatch = useAppDispatch();
  const items = useAppSelector(seleccionarItems);
  const totalUsd = useAppSelector(seleccionarTotalUsd);
  const [metodo, setMetodo] = useState<MetodoPago>(METODOS_PAGO[0]);
  const [referencia, setReferencia] = useState("");
  const [monto, setMonto] = useState("");

  if (items.length === 0) {
    return (
      <View style={styles.pantalla}>
        <ScreenHeader titulo="Finalizar compra" alVolver={() => navigation.goBack()} />
        <View style={styles.vacio}>
          <Ionicons name="receipt-outline" size={56} color={colors.textSoft} />
          <Text style={styles.vacioTexto}>Tu carrito está vacío.</Text>
          <AppButton titulo="VOLVER" onPress={() => navigation.goBack()} style={{ marginTop: spacing.lg }} />
        </View>
      </View>
    );
  }

  const confirmar = () => {
    if (metodo.requiereComprobante && (!referencia.trim() || !monto.trim())) {
      Alert.alert("Datos incompletos", "Ingresa la referencia y el monto pagado antes de confirmar.");
      return;
    }
    const factura = `FAC-${Math.floor(100000 + Math.random() * 900000)}`;
    dispatch(vaciar());
    navigation.replace("PagoExitoso", { factura, montoUsd: totalUsd });
  };

  return (
    <KeyboardAvoidingView style={styles.pantalla} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <ScreenHeader titulo="Finalizar compra" alVolver={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.contenido} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        {/* Resumen */}
        <GlassCard style={styles.tarjeta}>
          <Text style={styles.seccion}>RESUMEN DEL PEDIDO</Text>
          {items.map(({ producto, cantidad }) => (
            <View key={producto.id} style={styles.resumenFila}>
              <Text style={styles.resumenTexto} numberOfLines={1}>
                {cantidad}× {producto.nombre}
              </Text>
              <Text style={styles.resumenPrecio}>{aUsd(producto.precioUsd * cantidad)}</Text>
            </View>
          ))}
          <View style={styles.divisor} />
          <View style={styles.resumenFila}>
            <Text style={styles.totalLabel}>Total a pagar</Text>
            <Text style={styles.totalValor}>{aUsd(totalUsd)}</Text>
          </View>
          <View style={styles.resumenFila}>
            <Text style={styles.totalLabel}>{metodo.moneda === "Bs" ? "En bolívares" : "En dólares"}</Text>
            <Text style={[styles.totalBs, { color: colors.yellow }]}>
              {metodo.moneda === "Bs" ? aBs(totalUsd) : aUsd(totalUsd)}
            </Text>
          </View>
        </GlassCard>

        {/* Método de pago */}
        <GlassCard style={styles.tarjeta}>
          <Text style={styles.seccion}>MÉTODO DE PAGO</Text>
          <View style={styles.metodos}>
            {METODOS_PAGO.map((m) => {
              const activo = metodo.id === m.id;
              return (
                <Pressable key={m.id} onPress={() => setMetodo(m)} style={[styles.metodo, activo && styles.metodoActivo]}>
                  <View style={[styles.radioCirculo, activo && styles.radioCirculoActivo]} />
                  <Ionicons name={m.icono as keyof typeof Ionicons.glyphMap} size={18} color={activo ? colors.yellow : colors.textSoft} />
                  <Text style={[styles.metodoTexto, activo && styles.metodoTextoActivo]}>{m.etiqueta}</Text>
                  <View style={styles.monedaPill}>
                    <Text style={[styles.monedaTexto, activo && styles.monedaTextoActivo]}>{m.moneda}</Text>
                  </View>
                </Pressable>
              );
            })}
          </View>

          {/* Formulario */}
          <View style={styles.form}>
            <View style={styles.campo}>
              <Text style={styles.campoLabel}>FECHA DEL PAGO</Text>
              <View style={styles.input}>
                <Ionicons name="calendar-outline" size={16} color={colors.textSoft} />
                <Text style={styles.inputTexto}>{FECHA_HOY}</Text>
                <Text style={styles.inputHint}>Solo fechas actuales o anteriores</Text>
              </View>
            </View>

            <View style={styles.campo}>
              <Text style={styles.campoLabel}>REFERENCIA / N° DE TRANSACCIÓN</Text>
              <View style={styles.input}>
                <Ionicons name="pricetag-outline" size={16} color={colors.textSoft} />
                <TextInput
                  style={styles.inputControl}
                  placeholder="Ej: REF-884712"
                  placeholderTextColor={colors.placeholder}
                  value={referencia}
                  onChangeText={setReferencia}
                  maxLength={20}
                  autoCapitalize="characters"
                />
              </View>
            </View>

            <View style={styles.campo}>
              <Text style={styles.campoLabel}>MONTO PAGADO</Text>
              <View style={styles.input}>
                <Text style={styles.prefijo}>{metodo.moneda === "Bs" ? "Bs" : "$"}</Text>
                <TextInput
                  style={styles.inputControl}
                  placeholder={metodo.moneda === "Bs" ? "0,00" : "0.00"}
                  placeholderTextColor={colors.placeholder}
                  value={monto}
                  onChangeText={(t) => setMonto(t.replace(/[^0-9.,]/g, ""))}
                  keyboardType="decimal-pad"
                />
              </View>
            </View>

            {/* Comprobante */}
            <View style={styles.campo}>
              <Text style={styles.campoLabel}>COMPROBANTE DE PAGO</Text>
              {metodo.requiereComprobante ? (
                <View style={styles.dropzone}>
                  <Ionicons name="cloud-upload-outline" size={26} color={colors.yellow} />
                  <Text style={styles.dropzoneTexto}>Toca para subir la captura</Text>
                  <Text style={styles.dropzoneHint}>PNG · JPG · máx 5MB</Text>
                </View>
              ) : (
                <View style={styles.notaEfectivo}>
                  <Text style={styles.notaEfectivoTexto}>Pago confirmado al momento de la entrega.</Text>
                </View>
              )}
            </View>

            <View style={styles.nota}>
              <Text style={styles.notaTexto}>
                {metodo.requiereComprobante
                  ? "El comprobante será verificado por nuestro equipo."
                  : "El pago en efectivo se valida con tu identificación al retirar."}
              </Text>
            </View>
          </View>
        </GlassCard>

        <View style={styles.acciones}>
          <AppButton titulo="Volver al catálogo" variant="ghost" onPress={() => navigation.navigate("Tabs", { screen: "Catalogo" })} style={styles.accion} />
          <AppButton titulo="CONFIRMAR PAGO" onPress={confirmar} style={styles.accion} />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  pantalla: { flex: 1, backgroundColor: colors.bg },
  contenido: { paddingHorizontal: spacing.lg, paddingBottom: spacing.xxl, gap: spacing.md },
  vacio: { flex: 1, alignItems: "center", justifyContent: "center", gap: spacing.sm },
  vacioTexto: { fontFamily: fontFamily.bodyMedium, fontSize: 13, color: colors.textMuted },
  tarjeta: { gap: spacing.md },
  seccion: { fontFamily: fontFamily.bodyExtraBold, fontSize: 11, letterSpacing: 1.2, color: colors.textMuted },
  resumenFila: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: spacing.md },
  resumenTexto: { flex: 1, fontFamily: fontFamily.bodyMedium, fontSize: 13, color: colors.text },
  resumenPrecio: { fontFamily: fontFamily.bodyBold, fontSize: 13, color: colors.textMuted },
  divisor: { height: 1, backgroundColor: colors.border },
  totalLabel: { fontFamily: fontFamily.bodyMedium, fontSize: 13, color: colors.textMuted },
  totalValor: { fontFamily: fontFamily.heading, fontSize: 22, color: colors.text },
  totalBs: { fontFamily: fontFamily.heading, fontSize: 16 },
  metodos: { gap: spacing.sm },
  metodo: { flexDirection: "row", alignItems: "center", gap: spacing.md, backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, borderRadius: radius.md, padding: spacing.md },
  metodoActivo: { borderColor: "rgba(243,197,0,0.68)" },
  radioCirculo: { width: 16, height: 16, borderRadius: 8, borderWidth: 2, borderColor: colors.border },
  radioCirculoActivo: { borderColor: colors.yellow, backgroundColor: colors.yellow },
  metodoTexto: { flex: 1, fontFamily: fontFamily.bodyMedium, fontSize: 13, color: colors.textMuted },
  metodoTextoActivo: { color: colors.text },
  monedaPill: { backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, borderRadius: radius.pill, paddingVertical: 2, paddingHorizontal: 8, overflow: "hidden" },
  monedaTexto: { fontFamily: fontFamily.bodyBold, fontSize: 10, color: colors.textSoft },
  monedaTextoActivo: { color: colors.yellow },
  form: { gap: spacing.md, marginTop: spacing.xs },
  campo: { gap: 6 },
  campoLabel: { fontFamily: fontFamily.bodyExtraBold, fontSize: 10, letterSpacing: 0.8, color: colors.textMuted },
  input: {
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
  inputTexto: { flex: 1, fontFamily: fontFamily.bodyMedium, fontSize: 14, color: colors.text },
  inputControl: { flex: 1, fontFamily: fontFamily.bodyMedium, fontSize: 14, color: colors.text, padding: 0 },
  inputHint: { fontFamily: fontFamily.bodyMedium, fontSize: 9, color: colors.textSoft },
  prefijo: { fontFamily: fontFamily.bodyBold, fontSize: 14, color: colors.yellow },
  dropzone: { alignItems: "center", gap: 4, borderWidth: 2, borderColor: "rgba(243,197,0,0.45)", borderStyle: "dashed", borderRadius: radius.md, backgroundColor: "rgba(243,197,0,0.06)", paddingVertical: 20 },
  dropzoneTexto: { fontFamily: fontFamily.bodyBold, fontSize: 13, color: colors.text },
  dropzoneHint: { fontFamily: fontFamily.bodyMedium, fontSize: 10, color: colors.textSoft },
  notaEfectivo: { backgroundColor: "rgba(243,197,0,0.1)", borderLeftWidth: 3, borderLeftColor: colors.yellow, borderRadius: radius.sm, padding: spacing.md },
  notaEfectivoTexto: { fontFamily: fontFamily.bodyMedium, fontSize: 12, color: colors.yellowSoft },
  nota: { backgroundColor: "rgba(243,197,0,0.1)", borderLeftWidth: 3, borderLeftColor: colors.yellow, borderRadius: radius.sm, padding: spacing.md },
  notaTexto: { fontFamily: fontFamily.bodyMedium, fontSize: 12, color: colors.yellowSoft },
  acciones: { flexDirection: "row", gap: spacing.md },
  accion: { flex: 1 },
});
