import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import { USUARIO_MOCK } from "@/data/mock";

type AuthState = {
  logueado: boolean;
  usuario: { nombre: string; rol: string };
  /** "Enviado" cuando el registro visual terminó (feedback en Login). */
  mensaje: string | null;
};

const initialState: AuthState = { logueado: false, usuario: USUARIO_MOCK, mensaje: null };

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    iniciarSesion(state) {
      state.logueado = true;
      state.mensaje = null;
    },
    cerrarSesion(state) {
      state.logueado = false;
      state.mensaje = null;
    },
    registrarCuenta(state, action: PayloadAction<string>) {
      state.mensaje = action.payload;
    },
    limpiarMensaje(state) {
      state.mensaje = null;
    },
  },
});

export const { iniciarSesion, cerrarSesion, registrarCuenta, limpiarMensaje } = authSlice.actions;

export default authSlice.reducer;
