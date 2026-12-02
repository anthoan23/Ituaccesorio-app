import { useMemo, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { AppButton } from "@/components/app-button";
import { GlassCard } from "@/components/glass-card";
import { Select } from "@/components/select";
import {
  FALLAS_TRADEIN,
  MODELOS_TRADEIN,
  VARIANTES_POR_MODELO,
  aUsd,
  precioBaseTradeIn,
  type EquipoTradeIn,
  type ModeloTradeIn,
  type VarianteTradeIn,
} from "@/data/mock";
import { colors, fontFamily, radius, spacing } from "@/theme";

/** Cotización mock: precio base − costo de fallas seleccionadas. */
function calcularCotizacion(equipo: EquipoTradeIn, clavesFallas: string[], liberado: boolean) {
  if (!liberado) return null;
  const fallas = FALLAS_TRADEIN.filter((f) => clavesFallas.includes(f.clave));
  const deduccion = fallas.reduce((acc, f) => acc + f.costo, 0);
  return { fallas, deduccion, monto: Math.max(0, equipo.baseUsd - deduccion) };
}

/** Estado de cada componente: OK (verde) o "No funciona" (rojo), como el formulario de test del taller web. */
type EstadoFalla = "ok" | "fallo";

export default function TradeInScreen() {
  const [equipo, setEquipo] = useState<EquipoTradeIn>({
    modelo: "iPhone 14",
    variante: "Pro",
    baseUsd: precioBaseTradeIn("iPhone 14", "Pro"),
  });
  const [liberado, setLiberado] = useState(true);
  const [estadosFallas, setEstadosFallas] = useState<Record<string, EstadoFalla>>({});
  const [mostrarLeyenda, setMostrarLeyenda] = useState(false);

  const cambiarModelo = (modelo: string) => {
    const m = modelo as ModeloTradeIn;
    const variante = VARIANTES_POR_MODELO[m][0];
    setEquipo({ modelo: m, variante, baseUsd: precioBaseTradeIn(m, variante) });
  };

  const cambiarVariante = (variante: VarianteTradeIn) =>
    setEquipo((prev) => ({ ...prev, variante, baseUsd: precioBaseTradeIn(prev.modelo, variante) }));

  /** Fallas marcadas como "No funciona" (las que restan a la cotización). */
  const clavesFallas = useMemo(
    () => FALLAS_TRADEIN.filter((f) => estadosFallas[f.clave] === "fallo").map((f) => f.clave),
    [estadosFallas],
  );
  const cotizacion = useMemo(() => calcularCotizacion(equipo, clavesFallas, liberado), [equipo, clavesFallas, liberado]);
  const bloqueado = !liberado;

  /** Tocar el pill activo vuelve al estado neutral. */
  const marcarFalla = (clave: string, estado: EstadoFalla) =>
    setEstadosFallas((prev) => {
      if (prev[clave] === estado) {
        const resto = { ...prev };
        delete resto[clave];
        return resto;
      }
      return { ...prev, [clave]: estado };
    });

  const marcarTodas = (estado: EstadoFalla) => {
    const todos: Record<string, EstadoFalla> = {};
    FALLAS_TRADEIN.forEach((f) => {
      todos[f.clave] = estado;
    });
    setEstadosFallas(todos);
  };

  return (
    <View style={styles.pantalla}>
      <ScrollView contentContainerStyle={styles.contenido} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.filaTitulo}>
            <Text style={styles.titulo}>Trade-In</Text>
            <View style={styles.punto} />
          </View>
        </View>

        {/* Datos del equipo */}
        <GlassCard style={styles.tarjeta}>
          <Text style={styles.seccion}>DATOS DEL EQUIPO</Text>

          <Text style={styles.label}>Equipo</Text>
          <Select valor={equipo.modelo} opciones={MODELOS_TRADEIN} onChange={cambiarModelo} />

          <Text style={styles.label}>Variante</Text>
          <View style={styles.variantes}>
            {VARIANTES_POR_MODELO[equipo.modelo].map((v) => (
              <Pressable
                key={v}
                onPress={() => cambiarVariante(v)}
                style={[styles.variante, equipo.variante === v && styles.varianteActiva]}
              >
                <Text style={[styles.varianteTexto, equipo.variante === v && styles.varianteTextoActiva]}>{v}</Text>
              </Pressable>
            ))}
          </View>

          <Text style={styles.label}>¿El equipo está liberado?</Text>
          <View style={styles.radios}>
            <Pressable onPress={() => setLiberado(true)} style={[styles.radio, liberado && styles.radioActivo]}>
              <View style={[styles.radioCirculo, liberado && styles.radioCirculoActivo]} />
              <Text style={[styles.radioTexto, liberado && styles.radioTextoActivo]}>Sí, está liberado</Text>
            </Pressable>
            <Pressable onPress={() => setLiberado(false)} style={[styles.radio, !liberado && styles.radioActivo]}>
              <View style={[styles.radioCirculo, !liberado && styles.radioCirculoActivo]} />
              <Text style={[styles.radioTexto, !liberado && styles.radioTextoActivo]}>No, está bloqueado</Text>
            </Pressable>
          </View>

          {bloqueado && (
            <View style={styles.alerta}>
              <Ionicons name="warning" size={16} color={colors.redBright} />
              <Text style={styles.alertaTexto}>Lo sentimos, el equipo debe estar liberado para calificar.</Text>
            </View>
          )}

          <View style={styles.labelFila}>
            <Text style={styles.label}>Fallas del equipo</Text>
            <Text style={styles.labelNota}>{clavesFallas.length} seleccionadas</Text>
          </View>

          <Pressable onPress={() => setMostrarLeyenda((v) => !v)} style={styles.leyendaBtn}>
            <Ionicons name="information-circle-outline" size={16} color={colors.textSoft} />
            <Text style={styles.leyendaBtnTexto}>Ver descripción de fallas</Text>
            <Ionicons name={mostrarLeyenda ? "chevron-up" : "chevron-down"} size={14} color={colors.textSoft} />
          </Pressable>
          {mostrarLeyenda && (
            <View style={styles.leyenda}>
              {FALLAS_TRADEIN.map((f) => (
                <Text key={f.clave} style={styles.leyendaItem}>• {f.etiqueta}: {f.descripcion}</Text>
              ))}
            </View>
          )}

          {/* Botones "marcar todas" (estilo formulario de test del taller web) */}
          <View style={styles.marcarFila}>
            <Pressable onPress={() => marcarTodas("ok")} style={({ pressed }) => [styles.btnMarcar, styles.btnMarcarOk, pressed && { opacity: 0.7 }]}>
              <Ionicons name="checkmark" size={13} color={colors.greenBright} />
              <Text style={[styles.btnMarcarTexto, { color: colors.greenBright }]}>Marcar todas OK</Text>
            </Pressable>
            <Pressable onPress={() => marcarTodas("fallo")} style={({ pressed }) => [styles.btnMarcar, styles.btnMarcarFallo, pressed && { opacity: 0.7 }]}>
              <Ionicons name="close" size={13} color={colors.redBright} />
              <Text style={[styles.btnMarcarTexto, { color: colors.redBright }]}>Marcar todas fallas</Text>
            </Pressable>
          </View>

          {/* Filas tipo test-row-item: componente a la izquierda + pills OK / No funciona a la derecha */}
          <View style={styles.fallas}>
            {FALLAS_TRADEIN.map((f) => {
              const estado = estadosFallas[f.clave];
              return (
                <View key={f.clave} style={styles.fallaFila}>
                  <Text style={styles.fallaLabel} numberOfLines={1}>{f.etiqueta}</Text>
                  {f.costoAlto && (
                    <View style={styles.costoAlto}>
                      <Text style={styles.costoAltoTexto}>Costo alto</Text>
                    </View>
                  )}
                  <View style={styles.pills}>
                    <Pressable
                      hitSlop={6}
                      onPress={() => marcarFalla(f.clave, "ok")}
                      style={[styles.pill, estado === "ok" && styles.pillOkActiva]}
                    >
                      <Ionicons name="checkmark" size={13} color={colors.greenBright} />
                    </Pressable>
                    <Pressable
                      hitSlop={6}
                      onPress={() => marcarFalla(f.clave, "fallo")}
                      style={[styles.pill, estado === "fallo" && styles.pillFalloActiva]}
                    >
                      <Ionicons name="close" size={13} color={colors.redBright} />
                    </Pressable>
                  </View>
                </View>
              );
            })}
          </View>

          <AppButton titulo="COTIZAR" disabled={bloqueado} onPress={() => {}} />
        </GlassCard>

        {/* Resultado estimado */}
        <GlassCard style={styles.tarjeta}>
          <Text style={styles.label}>MONTO ESTIMADO (USD)</Text>
          <Text style={styles.monto}>{cotizacion ? aUsd(cotizacion.monto) : "$0.00"}</Text>

          <View style={styles.kpis}>
            <View style={styles.kpi}>
              <Text style={styles.kpiLabel}>Precio base</Text>
              <Text style={styles.kpiValor}>{aUsd(equipo.baseUsd)}</Text>
            </View>
            <View style={styles.kpiDivisor} />
            <View style={styles.kpi}>
              <Text style={styles.kpiLabel}>Deducción</Text>
              <Text style={[styles.kpiValor, { color: cotizacion ? colors.red : colors.text }]}>
                {cotizacion ? `−${aUsd(cotizacion.deduccion)}` : "−$0.00"}
              </Text>
            </View>
            <View style={styles.kpiDivisor} />
            <View style={styles.kpi}>
              <Text style={styles.kpiLabel}>Total fallas</Text>
              <Text style={styles.kpiValor}>{cotizacion ? aUsd(cotizacion.deduccion) : "$0.00"}</Text>
            </View>
          </View>

          <Text style={styles.label}>Detalle de fallas</Text>
          {cotizacion && cotizacion.fallas.length > 0 ? (
            <View style={styles.detalles}>
              {cotizacion.fallas.map((f) => (
                <View key={f.clave} style={styles.detalleFila}>
                  <Text style={styles.detalleTexto}>{f.etiqueta} · {f.descripcion}</Text>
                  <Text style={styles.detalleCosto}>{aUsd(f.costo)}</Text>
                </View>
              ))}
            </View>
          ) : (
            <Text style={styles.vacio}>No hay fallas seleccionadas.</Text>
          )}

          <View style={bloqueado ? styles.mensajeError : cotizacion ? styles.mensajeExito : styles.mensajeInfo}>
            <Text
              style={
                bloqueado ? styles.mensajeErrorTexto : cotizacion ? styles.mensajeExitoTexto : styles.mensajeInfoTexto
              }
            >
              {bloqueado
                ? "No se puede cotizar un equipo bloqueado."
                : cotizacion
                  ? "Cotización generada correctamente."
                  : "Selecciona las fallas y presiona 'Cotizar' para ver la estimación."}
            </Text>
          </View>
        </GlassCard>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  pantalla: { flex: 1, backgroundColor: colors.bg },
  contenido: { paddingHorizontal: spacing.lg, paddingBottom: spacing.xxl, gap: spacing.md },
  header: { paddingTop: 56, gap: 6 },
  filaTitulo: { flexDirection: "row", alignItems: "center", gap: 6 },
  titulo: { fontFamily: fontFamily.heading, fontSize: 24, color: colors.text },
  punto: { width: 7, height: 7, borderRadius: 4, backgroundColor: colors.yellow },
  tarjeta: { gap: spacing.md },
  seccion: { fontFamily: fontFamily.bodyExtraBold, fontSize: 11, letterSpacing: 1.2, color: colors.textMuted },
  label: { fontFamily: fontFamily.bodyExtraBold, fontSize: 11, letterSpacing: 0.8, color: colors.textMuted },
  labelNota: { fontFamily: fontFamily.bodyMedium, fontSize: 11, color: colors.textSoft },
  labelFila: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  variantes: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm },
  variante: { backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, borderRadius: radius.pill, paddingVertical: 7, paddingHorizontal: 14, overflow: "hidden" },
  varianteActiva: { backgroundColor: colors.yellow, borderColor: colors.yellow },
  varianteTexto: { fontFamily: fontFamily.bodyBold, fontSize: 12, color: colors.textMuted },
  varianteTextoActiva: { color: colors.ink },
  radios: { flexDirection: "row", gap: spacing.sm },
  radio: { flex: 1, flexDirection: "row", alignItems: "center", gap: spacing.sm, backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, borderRadius: radius.md, padding: 12 },
  radioActivo: { borderColor: "rgba(243,197,0,0.68)" },
  radioCirculo: { width: 16, height: 16, borderRadius: 8, borderWidth: 2, borderColor: colors.border },
  radioCirculoActivo: { borderColor: colors.yellow, backgroundColor: colors.yellow },
  radioTexto: { fontFamily: fontFamily.bodyMedium, fontSize: 12, color: colors.textMuted },
  radioTextoActivo: { color: colors.text },
  alerta: { flexDirection: "row", alignItems: "center", gap: spacing.sm, backgroundColor: "rgba(220,38,38,0.1)", borderColor: "rgba(220,38,38,0.22)", borderWidth: 1, borderRadius: radius.sm, padding: spacing.md },
  alertaTexto: { flex: 1, fontFamily: fontFamily.bodyMedium, fontSize: 12, color: colors.redBright },
  fallas: { gap: spacing.sm },
  fallaFila: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.sm,
    paddingHorizontal: 10,
    paddingVertical: 6,
    minHeight: 36,
  },
  fallaLabel: { flex: 1, fontFamily: fontFamily.bodyBold, fontSize: 12, color: colors.text },
  marcarFila: { flexDirection: "row", gap: spacing.sm, flexWrap: "wrap" },
  btnMarcar: { flexDirection: "row", alignItems: "center", gap: 6, borderRadius: radius.sm, borderWidth: 1, paddingVertical: 6, paddingHorizontal: 12 },
  btnMarcarOk: { borderColor: "rgba(34,197,94,0.3)", backgroundColor: "rgba(34,197,94,0.05)" },
  btnMarcarFallo: { borderColor: "rgba(239,68,68,0.3)", backgroundColor: "rgba(239,68,68,0.05)" },
  btnMarcarTexto: { fontFamily: fontFamily.bodyBold, fontSize: 11 },
  pills: { flexDirection: "row", gap: 6 },
  pill: { borderRadius: radius.sm, borderWidth: 1, borderColor: "transparent", paddingVertical: 3, paddingHorizontal: 10, alignItems: "center", justifyContent: "center" },
  pillOkActiva: { backgroundColor: "rgba(34,197,94,0.15)", borderColor: colors.greenBright },
  pillFalloActiva: { backgroundColor: "rgba(239,68,68,0.15)", borderColor: colors.redBright },
  costoAlto: { backgroundColor: "rgba(239,68,68,0.15)", borderColor: colors.redBright, borderWidth: 1, borderRadius: radius.pill, paddingVertical: 1, paddingHorizontal: 6, overflow: "hidden" },
  costoAltoTexto: { fontFamily: fontFamily.bodyBold, fontSize: 8, color: "#F87171", letterSpacing: 0.3 },
  leyendaBtn: { flexDirection: "row", alignItems: "center", gap: 6, backgroundColor: colors.surface, borderRadius: radius.sm, padding: 10 },
  leyendaBtnTexto: { flex: 1, fontFamily: fontFamily.bodyMedium, fontSize: 11, color: colors.textSoft },
  leyenda: { backgroundColor: "rgba(255,255,255,0.05)", borderRadius: radius.sm, padding: spacing.md, gap: 4 },
  leyendaItem: { fontFamily: fontFamily.bodyMedium, fontSize: 11, color: colors.textMuted },
  monto: { fontFamily: fontFamily.heading, fontSize: 40, color: colors.yellow },
  kpis: { flexDirection: "row", backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, borderRadius: radius.md, paddingVertical: 10 },
  kpi: { flex: 1, alignItems: "center", gap: 2 },
  kpiDivisor: { width: 1, backgroundColor: colors.border },
  kpiLabel: { fontFamily: fontFamily.bodyMedium, fontSize: 10, color: colors.textSoft },
  kpiValor: { fontFamily: fontFamily.bodyBold, fontSize: 14, color: colors.text },
  detalles: { gap: 6 },
  detalleFila: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: spacing.md },
  detalleTexto: { flex: 1, fontFamily: fontFamily.bodyMedium, fontSize: 12, color: colors.textMuted },
  detalleCosto: { fontFamily: fontFamily.bodyBold, fontSize: 12, color: colors.yellow },
  vacio: { fontFamily: fontFamily.bodyMedium, fontSize: 12, color: colors.textSoft },
  mensajeInfo: { backgroundColor: "rgba(255,255,255,0.05)", borderLeftWidth: 3, borderLeftColor: colors.textSoft, borderRadius: radius.sm, padding: spacing.md },
  mensajeInfoTexto: { fontFamily: fontFamily.bodyMedium, fontSize: 12, color: colors.textMuted },
  mensajeExito: { backgroundColor: "rgba(34,197,94,0.1)", borderLeftWidth: 3, borderLeftColor: colors.greenBright, borderRadius: radius.sm, padding: spacing.md },
  mensajeExitoTexto: { fontFamily: fontFamily.bodyMedium, fontSize: 12, color: colors.greenBright },
  mensajeError: { backgroundColor: "rgba(220,38,38,0.1)", borderLeftWidth: 3, borderLeftColor: colors.redBright, borderRadius: radius.sm, padding: spacing.md },
  mensajeErrorTexto: { fontFamily: fontFamily.bodyMedium, fontSize: 12, color: colors.redBright },
});
