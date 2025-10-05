import { createSlice } from "@reduxjs/toolkit"
import { fakeLogin } from "./services/fakeLogin"

export interface AuthUser {
  email: string
  name: string
}

export interface AuthState {
  status: "idle" | "loading" | "authenticated"
  user: AuthUser | null
  error: string | null
}

const initialState: AuthState = {
  status: "idle",
  user: null,
  error: null,
}

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout(state) {
      state.status = "idle"
      state.user = null
      state.error = null
    },
    resetAuthError(state) {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fakeLogin.pending, (state) => {
        state.status = "loading"
        state.error = null
      })
      .addCase(fakeLogin.fulfilled, (state, action) => {
        state.status = "authenticated"
        state.user = action.payload
      })
      .addCase(fakeLogin.rejected, (state, action) => {
        state.status = "idle"
        state.error = action.payload ?? "Не удалось выполнить вход"
      })
  },
})

export const { logout, resetAuthError } = authSlice.actions

export const authReducer = authSlice.reducer
