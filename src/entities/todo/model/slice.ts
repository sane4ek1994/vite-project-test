import { createSlice, nanoid, type PayloadAction } from "@reduxjs/toolkit"
import type { Todo, TodoFilter, TodoState } from "./types"

const initialState: TodoState = {
  items: [
    {
      id: nanoid(),
      title: "Разобраться с FSD",
      completed: false,
      createdAt: new Date().toISOString(),
    },
    {
      id: nanoid(),
      title: "Настроить Tailwind и shadcn",
      completed: true,
      createdAt: new Date().toISOString(),
    },
  ],
  filter: "all",
}

const todosSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {
    addTodo: {
      reducer: (state, action: PayloadAction<Todo>) => {
        state.items.unshift(action.payload)
      },
      prepare: (title: string) => {
        const trimmedTitle = title.trim()

        return {
          payload: {
            id: nanoid(),
            title: trimmedTitle,
            completed: false,
            createdAt: new Date().toISOString(),
          } satisfies Todo,
        }
      },
    },
    toggleTodo(state, action: PayloadAction<string>) {
      const todo = state.items.find((item) => item.id === action.payload)
      if (todo) {
        todo.completed = !todo.completed
      }
    },
    removeTodo(state, action: PayloadAction<string>) {
      state.items = state.items.filter((item) => item.id !== action.payload)
    },
    clearCompleted(state) {
      state.items = state.items.filter((item) => !item.completed)
    },
    setFilter(state, action: PayloadAction<TodoFilter>) {
      state.filter = action.payload
    },
    reorderTodos(state, action: PayloadAction<Todo[]>) {
      state.items = action.payload
    },
  },
})

export const { addTodo, toggleTodo, removeTodo, clearCompleted, setFilter, reorderTodos } =
  todosSlice.actions

export const todosReducer = todosSlice.reducer
