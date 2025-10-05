import { configureStore } from "@reduxjs/toolkit"
import { authReducer } from "@/features/auth/model/slice"
import { todosReducer } from "@/entities/todo/model/slice"

export const store = configureStore({
  reducer: {
    auth: authReducer,
    todos: todosReducer,
  },
  devTools: import.meta.env.DEV,
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
