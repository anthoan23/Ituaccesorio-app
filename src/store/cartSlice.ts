import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import { PRODUCTOS, type Producto } from "@/data/mock";

export type CartItem = {
  producto: Producto;
  cantidad: number;
};

const MAX_CANTIDAD = 10;

type CartState = {
  items: CartItem[];
};

const initialState: CartState = { items: [] };

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    agregar(state, action: PayloadAction<number>) {
      const producto = PRODUCTOS.find((p) => p.id === action.payload);
      if (!producto || producto.stock <= 0) return;
      const item = state.items.find((i) => i.producto.id === producto.id);
      if (item) {
        item.cantidad = Math.min(item.cantidad + 1, MAX_CANTIDAD, producto.stock);
      } else {
        state.items.push({ producto, cantidad: 1 });
      }
    },
    cambiarCantidad(state, action: PayloadAction<{ productoId: number; cantidad: number }>) {
      const item = state.items.find((i) => i.producto.id === action.payload.productoId);
      if (!item) return;
      if (action.payload.cantidad <= 0) {
        state.items = state.items.filter((i) => i.producto.id !== action.payload.productoId);
        return;
      }
      item.cantidad = Math.min(action.payload.cantidad, MAX_CANTIDAD, item.producto.stock);
    },
    eliminar(state, action: PayloadAction<number>) {
      state.items = state.items.filter((i) => i.producto.id !== action.payload);
    },
    vaciar() {
      return initialState;
    },
  },
});

export const { agregar, cambiarCantidad, eliminar, vaciar } = cartSlice.actions;

export default cartSlice.reducer;

/* ===== Selectores ===== */

export const seleccionarItems = (s: { cart: CartState }) => s.cart.items;

export const seleccionarCantidadTotal = (s: { cart: CartState }) =>
  s.cart.items.reduce((acc, i) => acc + i.cantidad, 0);

export const seleccionarTotalUsd = (s: { cart: CartState }) =>
  s.cart.items.reduce((acc, i) => acc + i.producto.precioUsd * i.cantidad, 0);
