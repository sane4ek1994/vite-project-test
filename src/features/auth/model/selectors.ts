import { createSelector } from "@reduxjs/toolkit"
import type { RootState } from "@/app/providers/store/store"
import type { AuthState } from "./slice"

export const selectAuthState = (state: RootState): AuthState => state.auth

export const selectAuthStatus = (state: RootState) => selectAuthState(state).status

export const selectAuthError = (state: RootState) => selectAuthState(state).error

export const selectAuthUser = (state: RootState) => selectAuthState(state).user

export const selectIsAuthenticated = createSelector(selectAuthState, (state) => state.status === "authenticated")
