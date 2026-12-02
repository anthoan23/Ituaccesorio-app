import { useMemo, useState } from "react";
import { Alert, FlatList, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { CompositeScreenProps } from "@react-navigation/native";
import type { BottomTabScreenProps } from "@react-navigation/bottom-tabs";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";

import { AppButton } from "@/components/app-button";
import { aUsd, aBs, PRODUCTOS, type Clase, type Producto } from "@/data/mock";
import type { RootStackParams, TabsParams } from "@/navigation/app-navigator";
import { agregar, useAppDispatch } from "@/store";
import { colors, fontFamily, radius, spacing } from "@/theme";

type Props = CompositeScreenProps<
  BottomTabScreenProps<TabsParams, "Catalogo">,
  NativeStackScreenProps<RootStackParams>
>;

type Filtro = "Todo" | Clase;

const FILTROS: Filtro[] = ["Todo", "Teléfonos", "Repuestos", "Accesorios"];

export default function CatalogoScreen({ navigation }: Props) {
  const dispatch = useAppDispatch();
  const [busqueda, setBusqueda] = useState("");
  const [filtro, setFiltro] = useState<Filtro>("Todo");

  const productos = useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    return PRODUCTOS.filter(
      (p) =>
        (filtro === "Todo" || p.clase === filtro) &&
        (!q || p.nombre.toLowerCase().includes(q) || p.marca.toLowerCase().includes(q)),
    );
  }, [filtro, busqueda]);

  const confirmarAgregar = (p: Producto) => {
    dispatch(agregar(p.id));
    Alert.alert("Producto agregado", `${p.nombre} se añadió al carrito.`);
  };

  return (
    <View style={styles.pantalla}>
      <FlatList
        data={productos}
        keyExtractor={(p) => String(p.id)}
        numColumns={2}
        columnWrapperStyle={styles.columna}
        contentContainerStyle={styles.contenido}
        ListHeaderComponent={
          <View style={styles.header}>
            <View style={styles.headerFila}>
              <View style={styles.filaTitulo}>
                <Text style={styles.titulo}>Catálogo</Text>
                <View style={styles.punto} />
              </View>
              <Pressable
                hitSlop={8}
                onPress={() => navigation.navigate("Carrito")}
                style={({ pressed }) => [styles.cartBtn, pressed && { opacity: 0.7 }]}
              >
                <Ionicons name="cart-outline" size={22} color={colors.text} />
              </Pressable>
            </View>

            {/* Buscador */}
            <View style={styles.buscador}>
              <Ionicons name="search" size={16} color={colors.textSoft} />
              <TextInput
                style={styles.buscadorInput}
                placeholder="Buscar productos..."
                placeholderTextColor={colors.placeholder}
                value={busqueda}
                onChangeText={setBusqueda}
                autoCapitalize="none"
              />
            </View>

            {/* Filtros */}
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filtros}>
              {FILTROS.map((f) => (
                <Pressable key={f} onPress={() => setFiltro(f)} style={[styles.chip, filtro === f && styles.chipActivo]}>
                  <Text style={[styles.chipTexto, filtro === f && styles.chipTextoActivo]}>{f}</Text>
                </Pressable>
              ))}
            </ScrollView>

            {/* Contador */}
            <View style={styles.contadorFila}>
              <Text style={styles.contador}>Productos</Text>
              <View style={styles.contadorPill}>
                <Text style={styles.contadorTexto}>{productos.length} productos</Text>
              </View>
            </View>
          </View>
        }
        renderItem={({ item }) => (
          <Pressable
            onPress={() => navigation.navigate("Producto", { id: item.id })}
            style={({ pressed }) => [styles.card, pressed && styles.cardPresionada]}
          >
            <View style={styles.imagen}>
              {item.stock > 0 && item.stock <= 5 && (
                <View style={[styles.stockBadge, styles.stockBadgePos]}>
                  <Text style={styles.stockTexto}>Pocas unidades</Text>
                </View>
              )}
              <Ionicons name={item.icono as keyof typeof Ionicons.glyphMap} size={42} color="rgba(243,197,0,0.75)" />
            </View>
            <Text style={styles.nombre} numberOfLines={1}>{item.nombre}</Text>
            <Text style={styles.marca}>{item.marca}</Text>
            <Text style={styles.precio}>{aUsd(item.precioUsd)}</Text>
            <Text style={styles.precioBs}>{aBs(item.precioUsd)}</Text>
            <AppButton
              small
              titulo={item.stock > 0 ? "Agregar" : "Agotado"}
              disabled={item.stock <= 0}
              onPress={() => confirmarAgregar(item)}
              style={styles.btnAgregar}
            />
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  pantalla: { flex: 1, backgroundColor: colors.bg },
  contenido: { paddingHorizontal: spacing.lg, paddingBottom: spacing.xl, rowGap: spacing.md },
  columna: { gap: spacing.md },
  header: { gap: spacing.md, paddingTop: 56 },
  headerFila: { flexDirection: "row", alignItems: "center" },
  filaTitulo: { flex: 1, flexDirection: "row", alignItems: "center", gap: 6 },
  titulo: { fontFamily: fontFamily.heading, fontSize: 24, color: colors.text },
  punto: { width: 7, height: 7, borderRadius: 4, backgroundColor: colors.yellow },
  cartBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  buscador: {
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
  buscadorInput: { flex: 1, color: colors.text, fontFamily: fontFamily.bodyMedium, fontSize: 14, padding: 0 },
  filtros: { flexDirection: "row", gap: spacing.sm },
  chip: { backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, borderRadius: radius.pill, paddingVertical: 7, paddingHorizontal: 14, overflow: "hidden" },
  chipActivo: { backgroundColor: colors.yellow, borderColor: colors.yellow },
  chipTexto: { fontFamily: fontFamily.bodyBold, fontSize: 12, color: colors.textMuted },
  chipTextoActivo: { color: colors.ink },
  contadorFila: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  contador: { fontFamily: fontFamily.headingMedium, fontSize: 17, color: colors.text },
  contadorPill: { backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, borderRadius: radius.pill, paddingVertical: 4, paddingHorizontal: 10, overflow: "hidden" },
  contadorTexto: { fontFamily: fontFamily.bodyMedium, fontSize: 11, color: colors.textMuted },
  card: {
    flex: 1,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.lg,
    padding: 12,
    gap: 4,
  },
  cardPresionada: { opacity: 0.85 },
  imagen: {
    height: 110,
    borderRadius: radius.md,
    backgroundColor: "rgba(243,197,0,0.06)",
    borderColor: "rgba(243,197,0,0.12)",
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.sm,
  },
  stockBadge: { backgroundColor: "rgba(180,83,9,0.15)", borderColor: colors.amber, borderWidth: 1, borderRadius: radius.pill, paddingVertical: 2, paddingHorizontal: 8, overflow: "hidden" },
  stockBadgePos: { position: "absolute", top: 8, left: 8 },
  stockTexto: { fontFamily: fontFamily.bodyBold, fontSize: 9, color: colors.amber, letterSpacing: 0.3 },
  nombre: { fontFamily: fontFamily.bodyBold, fontSize: 14, color: colors.text },
  marca: { fontFamily: fontFamily.bodyMedium, fontSize: 12, color: colors.textMuted },
  precio: { fontFamily: fontFamily.heading, fontSize: 16, color: colors.yellow, marginTop: 2 },
  precioBs: { fontFamily: fontFamily.bodyMedium, fontSize: 11, color: colors.textMuted },
  btnAgregar: { marginTop: spacing.sm },
});
