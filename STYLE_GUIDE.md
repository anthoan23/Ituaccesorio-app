# Style Guide — Ituaccesorio "Dark Glass"

> Documentación completa del sistema de diseño de la app **Ituaccesorio** (Expo / React Native).
> Guardado el 2026-11-30 antes de limpiar el proyecto. Todos los valores son exactos y listos para reutilizar.

---

## 1. Identidad visual

- **Estilo general:** Dark glassmorphism — superficies translúcidas blancas sobre fondo casi negro, acento amarillo como color de marca, tipografías geométricas (Space Grotesk para títulos, Manrope para cuerpo).
- **Fuente de los tokens:** `theme.ts` (derivado del `theme.css` de la web oficial).
- **StatusBar:** claro (`<StatusBar style="light" />`) en todas las pantallas.
- **Fondo global:** `colors.bg` aplicado vía `contentStyle: { backgroundColor: colors.bg }` en el Stack de `expo-router`.

---

## 2. Paleta de colores (`colors`)

### Fondos y superficies

| Token | Valor | Uso |
|---|---|---|
| `bg` | `#0A0A0A` | Fondo principal de la app |
| `bgSoft` | `#151515` | Fondo alterno / secciones |
| `surface` | `rgba(255,255,255,0.05)` | Cards de vidrio (GlassCard, chips, toggles) |
| `surfaceStrong` | `rgba(255,255,255,0.08)` | Superficie más marcada (toggles inactivos, tracks) |
| `border` | `rgba(255,255,255,0.08)` | Bordes estándar de cards |
| `borderSoft` | `rgba(255,255,255,0.04)` | Bordes sutiles |

### Texto

| Token | Valor | Uso |
|---|---|---|
| `text` | `#FFFFFF` | Texto principal / títulos |
| `textMuted` | `rgba(255,255,255,0.65)` | Texto secundario (body) |
| `textSoft` | `rgba(255,255,255,0.5)` | Texto tenue (labels de nav, placeholders secundarios) |

### Marca (amarillo)

| Token | Valor | Uso |
|---|---|---|
| `yellow` | `#F3C500` | Acento principal: FAB, chips activos, indicador de nav, botones |
| `yellowSoft` | `#F8DD69` | Borde de avatares |
| `yellowNavbar` | `#FFD60A` | Variante para navbar (web) |
| `ink` | `#121212` | Texto/tokens sobre fondo amarillo |

### Semánticos

| Token | Valor | Uso |
|---|---|---|
| `blue` | `#007AFF` | Gastos en gráficas, acciones secundarias |
| `green` | `#34C759` | Tendencias positivas, éxito |
| `red` | `#FF3B30` | Tendencias negativas, errores |
| `cyan` | `#17A2B8` | Estados "Revisión" |
| `orange` | `#FD7E14` | Estados "Reparación" |
| `gray` | `#9CA3AF` | Neutros |

### Inputs y overlays

| Token | Valor | Uso |
|---|---|---|
| `inputBg` | `rgba(255,255,255,0.06)` | Fondo de inputs |
| `inputBorder` | `rgba(243,197,0,0.35)` | Borde amarillo translúcido de inputs |
| `placeholder` | `rgba(255,255,255,0.45)` | Placeholder de inputs |
| `overlay` | `rgba(0,0,0,0.7)` | Overlays de modales |

```ts
export const colors = {
  bg: "#0A0A0A",
  bgSoft: "#151515",
  surface: "rgba(255,255,255,0.05)",
  surfaceStrong: "rgba(255,255,255,0.08)",
  border: "rgba(255,255,255,0.08)",
  borderSoft: "rgba(255,255,255,0.04)",

  text: "#FFFFFF",
  textMuted: "rgba(255,255,255,0.65)",
  textSoft: "rgba(255,255,255,0.5)",

  yellow: "#F3C500",
  yellowSoft: "#F8DD69",
  yellowNavbar: "#FFD60A",
  ink: "#121212",

  blue: "#007AFF",
  green: "#34C759",
  red: "#FF3B30",
  cyan: "#17A2B8",
  orange: "#FD7E14",
  gray: "#9CA3AF",

  inputBg: "rgba(255,255,255,0.06)",
  inputBorder: "rgba(243,197,0,0.35)",
  placeholder: "rgba(255,255,255,0.45)",

  overlay: "rgba(0,0,0,0.7)",
} as const;
```

---

## 3. Chips de estado (`statusColors`)

Patrón: pill translúcido (fondo del tono al 20%) + borde y texto del mismo tono. Texto en mayúsculas, `fontWeight: "700"`, `letterSpacing: 0.4`, `fontSize: 10`, padding `3px / 10px`, `borderRadius: 999`.

```ts
export const statusColors: Record<string, { bg: string; text: string }> = {
  Pendiente:     { bg: "rgba(255,193,7,0.2)",   text: "#FFC107" },
  Revisión:      { bg: "rgba(23,162,184,0.2)",  text: "#17A2B8" },
  Reparación:    { bg: "rgba(253,126,20,0.2)",  text: "#FD7E14" },
  Completado:    { bg: "rgba(40,167,69,0.2)",   text: "#28A745" },
  Asignada:      { bg: "rgba(59,130,246,0.2)",  text: "#60A5FA" },
  Entregado:     { bg: "rgba(108,117,125,0.2)", text: "#9CA3AF" },
  Aprobado:      { bg: "rgba(40,167,69,0.2)",   text: "#28A745" },
  Alerta:        { bg: "rgba(239,68,68,0.2)",   text: "#F87171" },
  Recibido:      { bg: "rgba(40,167,69,0.2)",   text: "#28A745" },
  "En tránsito": { bg: "rgba(59,130,246,0.2)",  text: "#60A5FA" },
  "En ruta":     { bg: "rgba(40,167,69,0.2)",   text: "#28A745" },
  Validado:      { bg: "rgba(40,167,69,0.2)",   text: "#28A745" },
  Rechazado:     { bg: "rgba(239,68,68,0.2)",   text: "#F87171" },
};
```

```tsx
// StatusChip — chip de estado translúcido con borde
<Text
  style={{
    overflow: "hidden",
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 0.4,
    paddingVertical: 3,
    paddingHorizontal: 10,
    borderRadius: 999,
    borderWidth: 1,
    backgroundColor: c.bg,      // del mapa statusColors
    color: c.text,
    borderColor: c.text,
    alignSelf: "flex-start",
  }}
>
  {estado.toUpperCase()}
</Text>
```

---

## 4. Tipografías (`fontFamily`)

Se cargaban con `expo-font` + `@expo-google-fonts/*` y se ocultaba el splash hasta terminar.

```ts
export const fontFamily = {
  heading:        "SpaceGrotesk_700Bold",   // Títulos (26px)
  headingMedium:  "SpaceGrotesk_500Medium", // Subtítulos (17px)
  body:           "Manrope_400Regular",     // Cuerpo
  bodyMedium:     "Manrope_500Medium",      // Cuerpo medio / labels de nav (11px)
  bodyBold:       "Manrope_700Bold",        // Énfasis, chips, datos
  bodyExtraBold:  "Manrope_800ExtraBold",   // Labels uppercase con tracking
} as const;
```

### Escala de texto (`ThemedText`)

| Tipo | Fuente | Tamaño | Color | Extra |
|---|---|---|---|---|
| `title` | SpaceGrotesk 700 | 26 | `text` | — |
| `subtitle` | SpaceGrotesk 500 | 17 | `text` | — |
| `body` | Manrope 500 | 14 | `textMuted` | — |
| `label` | Manrope 800 | 11 | `textMuted` | `letterSpacing: 1.6`, uppercase |
| `mono` | Manrope 700 | 14 | `text` | (valores/datos) |

Tamaños puntuales usados: título de header 24, valor KPI 22, leyenda gráfica 12, texto de filtros 12, labels de nav 11, labels/mini 10–11, día del gráfico 10, "MAX" 9, chip pequeño 9.

---

## 5. Radius y spacing

```ts
export const radius = {
  sm: 10,    // iconos/badges pequeños
  md: 12,
  lg: 16,    // GlassCard KPI, inputs, botones atrás
  xl: 18,    // GlassCard principal
  xxl: 20,
  pill: 999, // chips, filtros, FAB (círculo)
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;
```

---

## 6. Patrones de componentes

### GlassCard — card de vidrio

Base de todas las superficies: fondo translúcido + borde de 1px + radius xl.

```tsx
<View style={{
  backgroundColor: colors.surface,      // rgba(255,255,255,0.05)
  borderColor: colors.border,           // rgba(255,255,255,0.08)
  borderWidth: 1,
  borderRadius: radius.xl,              // 18
  padding: 16,
}}>
```

### KpiCard — tarjeta KPI con sparkline

Card de vidrio con `radius.lg` (16), padding 14. Estructura: cuadrito de icono (32×32, radius 10, fondo `${color}26` + borde `${color}55`), trend arriba a la derecha (11px bold, verde si sube / rojo si baja), label (10px), valor grande (22px, color del KPI), y **sparkline de barras sin SVG**: barras flex con `height: (v/max)*26+4` y `opacity: 0.35 + (i/len)*0.65`, gap 3, marginTop 10.

### ScreenHeader — header de subpantallas

Fila con: botón atrás circular (40×40, radius 20, fondo `surface`, borde `border`, icono flecha 20px blanco) + título (24px) con **punto amarillo de 7×7** (radius 4) al lado + label opcional (10px uppercase).

```tsx
<View style={{ flexDirection: "row", alignItems: "center", gap: spacing.md,
  paddingHorizontal: spacing.lg, paddingTop: spacing.sm, paddingBottom: spacing.md }}>
```

### BottomNav — barra de navegación inferior

- Altura 66 + insets bottom, fondo `bg`, borde superior 1px `border`, paddingTop 7 / paddingBottom 8.
- 5 tabs: **Inicio (home), Taller (build), Más (apps — centro), Ventas (cart), Empleados (people)**. Íconos Ionicons 22px.
- **Item activo:** color `yellow` con animación de rebote `withSpring(1.22, { damping: 20, stiffness: 320 })` al escalar; inactivo `textSoft`.
- **Indicador deslizante:** barra amarilla de 34×3 (radius 2) en el borde superior, animada con `withSpring(activeIndex * itemW + (itemW - 34) / 2, { damping: 26, stiffness: 340 })`.
- Label 11px con `fontFamily.bodyMedium`.

```tsx
// Núcleo de la animación (react-native-reanimated)
const scale = useSharedValue(1);
useEffect(() => { scale.value = withSpring(focused ? 1.22 : 1, { damping: 20, stiffness: 320 }); }, [focused, scale]);
const animStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
```

### Fab — botón flotante

Círculo amarillo 56×56 (radius 28) abajo a la derecha (`right: spacing.xl, bottom: 32`), icono "+" negro (28px), sombra amarilla: `shadowColor: yellow, shadowOpacity: 0.4, shadowRadius: 12, shadowOffset: {0, 4}, elevation: 8`.

### SearchField — buscador

Fila con ícono de lupa (16px `textSoft`) + TextInput. Estilo: fondo `inputBg`, borde 1px `inputBorder` (amarillo translúcido), radius `lg`, padding 12/14, texto blanco 14px Manrope 500, placeholder `placeholder`.

### FilterChips — filtros con selección única

ScrollView horizontal con gap `sm`. Chip: fondo `surface`, borde `border`, radius `pill`, padding 7/14, texto 12px Manrope 700 `textMuted`. **Activo:** fondo y borde `yellow`, texto `ink`. Opcional uppercase.

### StatusChip — ver sección 3.

### Toggle — switch visual

Pill 44×26 (radius 13, padding 3): activo amarillo, inactivo `surfaceStrong`. Knob 20×20 blanco; activo → alineado a la derecha y color `ink`.

### Avatar — circular con inicial

Texto centrado con fondo `yellow`, color `ink`, borde 2px `yellowSoft`, `fontWeight: "800"`, `fontSize: size*0.42`, width/height = size (44 por defecto).

### ProgressBar — barra de progreso

Track 6px (radius 3, fondo `surfaceStrong`) con fill amarillo (u otro color) redondeado, `overflow: hidden`.

### BarChart — gráfica comparativa sin SVG

Pares de barras (Ingresos = amarillo, Gastos = azul) de 10px de ancho, radius 3, gap 3, altura máx 110px escalada por `value/max`. Leyenda con puntos de 8×8. Día con máximo marcado con badge amarillo "MAX" (texto 9px `ink`, Manrope 800) y día resaltado en amarillo.

### SwipeTabs — navegación por swipe entre tabs

Pantallas con `react-native-gesture-handler` + `react-native-reanimated`: PanGestureHandler para arrastrar horizontalmente con `runOnJS` para cambiar de tab al superar umbral, y `Animated.View` para el desplazamiento con rebote al soltar.

---

## 7. Estructura de la app (antes de la limpieza)

- **Root layout:** Stack (`expo-router`) con `headerShown: false`, fondo `colors.bg`, `GestureHandlerRootView` raíz, fuentes de Google cargadas con `useFonts` y splash ocultado al terminar.
- **Tabs (5):** `inicio`, `taller`, `mas`, `ventas`, `empleados` — con `BottomNav` custom.
- **Pantallas:** `index` (dashboard), `orden/[id]`, `inventario`, `clientes`, `compras`, `proveedores`, `usuarios`, `reportes`, `tradein`, `tradein-gestion`, `bitacora`, `bd`, `cobrar`, `entregas`, `validacion`, `especialidades`, `cargos`, `notificaciones`, `perfil`.
- **Navegación programática:** `useRouter` de `expo-router`, back con `router.back()`.
- **Datos:** mock en `src/data/mock.ts`.
- **Alias:** `@/` → `src/` (configurado en `tsconfig.json`).

## 8. Checklist para reconstruir el estilo

1. Fondo `#0A0A0A` en todo el Stack + `StatusBar` light.
2. Toda superficie = `surface` + borde `border` + 1px + radius 16–18.
3. Amarillo `#F3C500` solo como acento (acciones, activos, indicador); texto sobre amarillo = `#121212`.
4. Títulos Space Grotesk 700; cuerpo Manrope; labels uppercase con tracking 1.6.
5. Chips de estado translúcidos con borde del mismo tono (ver mapa).
6. Animaciones spring con `damping: 20–26` y `stiffness: 320–340`.
