import { useSyncExternalStore } from "react";

import { PRODUCTOS, USUARIO_MOCK, type Producto } from "@/data/mock";

/**
 * Estado global mínimo de la app (fase mock): sesión + carrito.
 * Store externo plano + useSyncExternalStore — sin Redux ni dependencias.
 */
const MAX_CANTIDAD = 10;

export type CartItem = { producto: Producto; cantidad: number };

type AppState = {
  logueado: boolean;
  mensaje: string | null;
  items: CartItem[];
};

let estado: AppState = { logueado: false, mensaje: null, items: [] };

const suscriptores = new Set<() => void>();

const suscribir = (listener: () => void) => {
  suscriptores.add(listener);
  return () => {
    suscriptores.delete(listener);
  };
};

const obtenerSnapshot = () => estado;

/** Reemplaza el estado y notifica a los suscriptores. */
const setEstado = (siguiente: AppState) => {
  estado = siguiente;
  suscriptores.forEach((l) => l());
};

/* ===== Sesión ===== */

export const iniciarSesion = () => setEstado({ ...estado, logueado: true, mensaje: null });

export const cerrarSesion = () => setEstado({ ...estado, logueado: false, mensaje: null });

export const registrarCuenta = (mensaje: string) => setEstado({ ...estado, mensaje });

export const limpiarMensaje = () => setEstado({ ...estado, mensaje: null });

/* ===== Carrito (misma lógica que tenía el cartSlice) ===== */

export const agregar = (productoId: number) => {
  const producto = PRODUCTOS.find((p) => p.id === productoId);
  if (!producto || producto.stock <= 0) return;
  const item = estado.items.find((i) => i.producto.id === productoId);
  const items = item
    ? estado.items.map((i) =>
        i.producto.id === productoId
          ? { ...i, cantidad: Math.min(i.cantidad + 1, MAX_CANTIDAD, producto.stock) }
          : i,
      )
    : [...estado.items, { producto, cantidad: 1 }];
  setEstado({ ...estado, items });
};

export const cambiarCantidad = (productoId: number, cantidad: number) => {
  if (cantidad <= 0) {
    setEstado({ ...estado, items: estado.items.filter((i) => i.producto.id !== productoId) });
    return;
  }
  setEstado({
    ...estado,
    items: estado.items.map((i) =>
      i.producto.id === productoId ? { ...i, cantidad: Math.min(cantidad, MAX_CANTIDAD, i.producto.stock) } : i,
    ),
  });
};

export const eliminar = (productoId: number) =>
  setEstado({ ...estado, items: estado.items.filter((i) => i.producto.id !== productoId) });

export const vaciar = () => setEstado({ ...estado, items: [] });

/* ===== Hook único para las pantallas ===== */

export function useApp() {
  const state = useSyncExternalStore(suscribir, obtenerSnapshot);

  return {
    // Sesión
    logueado: state.logueado,
    usuario: USUARIO_MOCK,
    mensaje: state.mensaje,
    iniciarSesion,
    cerrarSesion,
    registrarCuenta,
    limpiarMensaje,
    // Carrito
    items: state.items,
    cantidadTotal: state.items.reduce((acc, i) => acc + i.cantidad, 0),
    totalUsd: state.items.reduce((acc, i) => acc + i.producto.precioUsd * i.cantidad, 0),
    agregar,
    cambiarCantidad,
    eliminar,
    vaciar,
  };
}
