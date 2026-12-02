/**
 * Datos mock de la app cliente (SOLO VISUAL — sin API).
 * Estructura inspirada en los endpoints de la web oficial.
 */
import { tasas } from "@/theme";

export type Clase = "Teléfonos" | "Accesorios" | "Repuestos" | "Protección";

export type Producto = {
  id: number;
  nombre: string;
  marca: string;
  clase: Clase;
  precioUsd: number;
  stock: number;
  icono: string; // nombre de ícono Ionicons para el placeholder visual
  descripcion: string;
  specs: Record<string, string>;
};

export const CLASES: Clase[] = ["Teléfonos", "Accesorios", "Repuestos", "Protección"];

export const MARCAS = ["Apple", "Anker", "Belkin", "Spigen", "Otterbox", "Genérica"];

export const PRODUCTOS: Producto[] = [
  {
    id: 1, nombre: "iPhone 15 Pro", marca: "Apple", clase: "Teléfonos", precioUsd: 1099, stock: 5, icono: "phone-portrait-outline",
    descripcion: "Equipo original sellado con cuerpo de titanio y puerto USB-C. Incluye cable y documentación de garantía.",
    specs: { Chip: "Apple A17 Pro", Pantalla: "6,1\" Super Retina XDR", Almacenamiento: "256 GB", Garantía: "12 meses" },
  },
  {
    id: 2, nombre: "iPhone 14", marca: "Apple", clase: "Teléfonos", precioUsd: 699, stock: 12, icono: "phone-portrait-outline",
    descripcion: "iPhone 14 con detección de choques y grabación en modo cine. Equipo original con garantía de tienda.",
    specs: { Chip: "Apple A15 Bionic", Pantalla: "6,1\" OLED", Almacenamiento: "128 GB", Garantía: "6 meses" },
  },
  {
    id: 3, nombre: "iPhone 13", marca: "Apple", clase: "Teléfonos", precioUsd: 499, stock: 3, icono: "phone-portrait-outline",
    descripcion: "iPhone 13 revisado por nuestro taller con batería al 90% o más de salud.",
    specs: { Chip: "Apple A15 Bionic", Pantalla: "6,1\" OLED", Almacenamiento: "128 GB", Garantía: "6 meses" },
  },
  {
    id: 4, nombre: "AirPods Pro 2", marca: "Apple", clase: "Accesorios", precioUsd: 249, stock: 10, icono: "headset-outline",
    descripcion: "Audio espacial personalizado y cancelación de ruido adaptativa. Estuche MagSafe incluido.",
    specs: { Chip: "Apple H2", "Cancelación de ruido": "ANC adaptativo", Batería: "Hasta 6 h por carga", Garantía: "6 meses" },
  },
  {
    id: 5, nombre: "Cargador 20W USB-C", marca: "Belkin", clase: "Accesorios", precioUsd: 19, stock: 25, icono: "battery-charging-outline",
    descripcion: "Carga rápida y segura para iPhone y iPad, con protección contra sobrecarga integrada.",
    specs: { Potencia: "20 W", Conector: "USB-C Power Delivery", Voltaje: "100–240 V", Garantía: "12 meses" },
  },
  {
    id: 6, nombre: "Cable USB-C 2m", marca: "Anker", clase: "Accesorios", precioUsd: 9, stock: 40, icono: "link-outline",
    descripcion: "Cable trenzado reforzado que soporta más de 20.000 flexiones sin dañarse.",
    specs: { Longitud: "2 m", Potencia: "Hasta 60 W", Material: "Nylon trenzado", Garantía: "12 meses" },
  },
  {
    id: 7, nombre: "Funda MagSafe", marca: "Apple", clase: "Protección", precioUsd: 25, stock: 4, icono: "shield-checkmark-outline",
    descripcion: "Silicona suave al tacto con imanes alineados para carga MagSafe sin quitar la funda.",
    specs: { Compatibilidad: "iPhone 15 Pro", Material: "Silicona", MagSafe: "Compatible", Garantía: "3 meses" },
  },
  {
    id: 8, nombre: "Mica de vidrio 9H", marca: "Spigen", clase: "Protección", precioUsd: 8, stock: 60, icono: "layers-outline",
    descripcion: "Vidrio templado de máxima dureza con instalación sin burbujas.",
    specs: { Dureza: "9H", Contenido: "2 unidades", Compatibilidad: "iPhone 14 / 15", Acabado: "Antihuellas" },
  },
  {
    id: 9, nombre: "Case reforzado", marca: "Otterbox", clase: "Protección", precioUsd: 35, stock: 0, icono: "shield-outline",
    descripcion: "Protección de grado militar contra golpes y caídas, con bordes elevados para la cámara.",
    specs: { Compatibilidad: "iPhone 13", Certificación: "MIL-STD 810G", Material: "Policarbonato + TPU", Garantía: "12 meses" },
  },
  {
    id: 10, nombre: "Batería iPhone 13", marca: "Genérica", clase: "Repuestos", precioUsd: 39, stock: 8, icono: "hardware-chip-outline",
    descripcion: "Batería nueva de repuesto con cero ciclos de carga, instalable en nuestro taller.",
    specs: { Capacidad: "3227 mAh", Compatibilidad: "iPhone 13", Ciclos: "0 (nueva)", Garantía: "3 meses" },
  },
  {
    id: 11, nombre: "Pantalla iPhone 12", marca: "Genérica", clase: "Repuestos", precioUsd: 89, stock: 2, icono: "phone-portrait-outline",
    descripcion: "Pantalla OLED de recambio con herramientas y adhesivo incluidos.",
    specs: { Compatibilidad: "iPhone 12", Tipo: "OLED", Incluye: "Herramientas + adhesivo", Garantía: "3 meses" },
  },
  {
    id: 12, nombre: "Cornetas iPhone 12", marca: "Genérica", clase: "Repuestos", precioUsd: 24, stock: 0, icono: "volume-medium-outline",
    descripcion: "Juego de altavoces de recambio para reparar fallas de audio.",
    specs: { Compatibilidad: "iPhone 12", Tipo: "Altavoz superior e inferior", Estado: "Recambio original", Garantía: "3 meses" },
  },
];

/** ===== Trade-In ===== */

export const MODELOS_TRADEIN = [
  "iPhone 11",
  "iPhone 12",
  "iPhone 13",
  "iPhone 14",
  "iPhone 15",
  "iPhone 16",
  "iPhone 17",
  "iPhone 18",
] as const;

export type ModeloTradeIn = (typeof MODELOS_TRADEIN)[number];

export type VarianteTradeIn = "Base" | "mini" | "Plus" | "Pro" | "Pro Max" | "Air";

/** Variantes disponibles por modelo (mock realista de la línea iPhone). */
export const VARIANTES_POR_MODELO: Record<ModeloTradeIn, VarianteTradeIn[]> = {
  "iPhone 11": ["Base", "Pro", "Pro Max"],
  "iPhone 12": ["Base", "mini", "Pro", "Pro Max"],
  "iPhone 13": ["Base", "mini", "Pro", "Pro Max"],
  "iPhone 14": ["Base", "Plus", "Pro", "Pro Max"],
  "iPhone 15": ["Base", "Plus", "Pro", "Pro Max"],
  "iPhone 16": ["Base", "Plus", "Pro", "Pro Max"],
  "iPhone 17": ["Base", "Pro", "Pro Max", "Air"],
  "iPhone 18": ["Base", "Pro", "Pro Max"],
};

/** Precio base de trade-in (USD) por combinación modelo|variante. */
export const PRECIOS_TRADEIN: Record<string, number> = {
  "iPhone 11|Base": 150,
  "iPhone 11|Pro": 220,
  "iPhone 11|Pro Max": 250,
  "iPhone 12|Base": 200,
  "iPhone 12|mini": 185,
  "iPhone 12|Pro": 300,
  "iPhone 12|Pro Max": 330,
  "iPhone 13|Base": 300,
  "iPhone 13|mini": 280,
  "iPhone 13|Pro": 400,
  "iPhone 13|Pro Max": 430,
  "iPhone 14|Base": 400,
  "iPhone 14|Plus": 430,
  "iPhone 14|Pro": 520,
  "iPhone 14|Pro Max": 550,
  "iPhone 15|Base": 480,
  "iPhone 15|Plus": 510,
  "iPhone 15|Pro": 640,
  "iPhone 15|Pro Max": 670,
  "iPhone 16|Base": 580,
  "iPhone 16|Plus": 610,
  "iPhone 16|Pro": 740,
  "iPhone 16|Pro Max": 780,
  "iPhone 17|Base": 680,
  "iPhone 17|Pro": 880,
  "iPhone 17|Pro Max": 930,
  "iPhone 17|Air": 990,
  "iPhone 18|Base": 780,
  "iPhone 18|Pro": 980,
  "iPhone 18|Pro Max": 1080,
};

export const precioBaseTradeIn = (modelo: ModeloTradeIn, variante: VarianteTradeIn): number =>
  PRECIOS_TRADEIN[`${modelo}|${variante}`] ?? 0;

export type EquipoTradeIn = { modelo: ModeloTradeIn; variante: VarianteTradeIn; baseUsd: number };

export type Falla = { clave: string; etiqueta: string; descripcion: string; costo: number; costoAlto?: boolean };

export const FALLAS_TRADEIN: Falla[] = [
  { clave: "power", etiqueta: "Botón de power", descripcion: "No enciende o falla intermitente", costo: 15 },
  { clave: "cornetas", etiqueta: "Cornetas", descripcion: "Audio distorsionado o nulo", costo: 20 },
  { clave: "mica", etiqueta: "Mica", descripcion: "Vidrio rayado o trizado", costo: 30 },
  { clave: "lcd", etiqueta: "LCD", descripcion: "Pantalla con daño o manchas", costo: 95, costoAlto: true },
  { clave: "tactil", etiqueta: "Táctil", descripcion: "Respuesta táctil irregular", costo: 45, costoAlto: true },
  { clave: "laterales", etiqueta: "Botones laterales", descripcion: "Volumen o bloqueo sin respuesta", costo: 18 },
  { clave: "inferiores", etiqueta: "Botones inferiores", descripcion: "Home o bar fallando", costo: 12 },
  { clave: "puerto", etiqueta: "Puerto de carga", descripcion: "Carga lenta o intermitente", costo: 25 },
  { clave: "wifi", etiqueta: "WiFi", descripcion: "Antena sin señal", costo: 22 },
  { clave: "cam_trasera", etiqueta: "Cámara trasera", descripcion: "Lente dañado o nítido no enfoca", costo: 60, costoAlto: true },
  { clave: "cam_frontal", etiqueta: "Cámara delantera", descripcion: "Frontal sin imagen", costo: 40, costoAlto: true },
  { clave: "flash", etiqueta: "Flash", descripcion: "No enciende el flash", costo: 14 },
  { clave: "auricular", etiqueta: "Señal auricular", descripcion: "Jack sin audio", costo: 10 },
  { clave: "microfono", etiqueta: "Micrófono", descripcion: "No se escucha en llamadas", costo: 12 },
  { clave: "proximidad", etiqueta: "Sensor de proximidad", descripcion: "Pantalla no se apaga al llamar", costo: 9 },
  { clave: "caja", etiqueta: "Caja", descripcion: "Sin caja original", costo: 5 },
  { clave: "cargador", etiqueta: "Cargador", descripcion: "Sin cargador original", costo: 6 },
  { clave: "cable", etiqueta: "Cable", descripcion: "Sin cable original", costo: 4 },
  { clave: "audifonos", etiqueta: "Audífonos", descripcion: "Sin audífonos originales", costo: 5 },
  { clave: "manuales", etiqueta: "Manuales", descripcion: "Sin manuales originales", costo: 2 },
];

/** ===== Carrito / pago ===== */

export type MetodoPago = { id: string; etiqueta: string; moneda: "Bs" | "USD"; icono: string; requiereComprobante: boolean };

export const METODOS_PAGO: MetodoPago[] = [
  { id: "pago_movil", etiqueta: "Pago Móvil", moneda: "Bs", icono: "phone-portrait-outline", requiereComprobante: true },
  { id: "zelle", etiqueta: "Zelle", moneda: "USD", icono: "cash-outline", requiereComprobante: true },
  { id: "binance", etiqueta: "Binance USDT", moneda: "USD", icono: "logo-usd", requiereComprobante: true },
  { id: "efectivo", etiqueta: "Efectivo", moneda: "Bs", icono: "wallet-outline", requiereComprobante: false },
];

/** ===== Utilidades de formato ===== */

const fmtUsd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const fmtBs = new Intl.NumberFormat("es-VE", { maximumFractionDigits: 0 });

export function aUsd(v: number): string {
  return fmtUsd.format(v);
}

export function aBs(usd: number): string {
  return `Bs ${fmtBs.format(usd * tasas.oficial)}`;
}

export function soloBs(usd: number): string {
  return fmtBs.format(usd * tasas.oficial);
}

export { tasas } from "@/theme";

export const USUARIO_MOCK = { nombre: "Ana", rol: "Cliente" };
