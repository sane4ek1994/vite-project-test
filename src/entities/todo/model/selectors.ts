import { createSelector } from "@reduxjs/toolkit"
import type { RootState } from "@/app/providers/store/store"
import type { TodoState } from "./types"

const selectTodoState = (state: RootState): TodoState => state.todos

export const selectTodos = (state: RootState) => selectTodoState(state).items

export const selectTodoFilter = (state: RootState) => selectTodoState(state).filter

export const selectFilteredTodos = createSelector([selectTodos, selectTodoFilter], (todos, filter) => {
  switch (filter) {
    case "active":
      return todos.filter((todo) => !todo.completed)
    case "completed":
      return todos.filter((todo) => todo.completed)
    default:
      return todos
  }
})

export const selectTodoStats = createSelector([selectTodos], (todos) => {
  const completed = todos.filter((todo) => todo.completed).length
  const total = todos.length

  return {
    total,
    completed,
    active: total - completed,
  }
})
