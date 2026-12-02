import { configureStore } from "@reduxjs/toolkit";
import { useDispatch, useSelector } from "react-redux";
import type { TypedUseSelectorHook } from "react-redux";

import authReducer, { cerrarSesion, iniciarSesion, limpiarMensaje, registrarCuenta } from "./authSlice";
import cartReducer, {
  agregar,
  cambiarCantidad,
  eliminar,
  seleccionarCantidadTotal,
  seleccionarItems,
  seleccionarTotalUsd,
  vaciar,
} from "./cartSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    cart: cartReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export {
  agregar,
  cambiarCantidad,
  eliminar,
  vaciar,
  iniciarSesion,
  cerrarSesion,
  registrarCuenta,
  limpiarMensaje,
  seleccionarCantidadTotal,
  seleccionarItems,
  seleccionarTotalUsd,
};

/** Hooks tipados para evitar `unknown` en los selectores. */
export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

