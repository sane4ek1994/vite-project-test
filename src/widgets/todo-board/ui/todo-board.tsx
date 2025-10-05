import { CheckCheck, Trash2 } from "lucide-react"

import { AddTodoForm } from "@/features/todo/add-task"
import { TodoFilters } from "@/features/todo/filters"
import {
  clearCompleted,
  removeTodo,
  toggleTodo,
} from "@/entities/todo/model/slice"
import {
  selectFilteredTodos,
  selectTodoStats,
} from "@/entities/todo/model/selectors"
import { useAppDispatch, useAppSelector } from "@/shared/lib/hooks"
import { cn } from "@/shared/lib/utils"
import { Button } from "@/shared/ui/button"
import { Checkbox } from "@/shared/ui/checkbox"

export const TodoBoard = () => {
  const dispatch = useAppDispatch()
  const todos = useAppSelector(selectFilteredTodos)
  const stats = useAppSelector(selectTodoStats)

  const hasTodos = todos.length > 0
  const hasCompleted = stats.completed > 0

  return (
    <div className="space-y-6">
      <AddTodoForm />

      <div className="overflow-hidden rounded-xl border bg-background shadow">
        <div className="flex flex-col gap-4 border-b bg-muted/40 p-4 sm:flex-row sm:items-center sm:justify-between">
          <TodoFilters />
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>Всего: {stats.total}</span>
            <span>Активные: {stats.active}</span>
            <span>Готово: {stats.completed}</span>
          </div>
        </div>

        <div className="flex flex-col gap-2 p-4">
          {hasTodos ? (
            todos.map((todo) => (
              <article
                key={todo.id}
                className="flex items-center gap-3 rounded-lg border border-transparent bg-card/70 px-3 py-2 transition hover:border-border"
              >
                <Checkbox
                  checked={todo.completed}
                  onCheckedChange={() => dispatch(toggleTodo(todo.id))}
                />
                <div className="flex-1">
                  <p className={cn("text-sm font-medium", todo.completed && "text-muted-foreground line-through")}>{todo.title}</p>
                  <p className="text-xs text-muted-foreground">
                    Добавлено {new Date(todo.createdAt).toLocaleString("ru-RU", {
                      hour: "2-digit",
                      minute: "2-digit",
                      day: "2-digit",
                      month: "2-digit",
                    })}
                  </p>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  className="text-muted-foreground hover:text-destructive"
                  onClick={() => dispatch(removeTodo(todo.id))}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </article>
            ))
          ) : (
            <div className="flex flex-col items-center gap-2 rounded-lg border border-dashed border-muted-foreground/40 bg-muted/20 px-6 py-12 text-center text-muted-foreground">
              <CheckCheck className="h-8 w-8" />
              <p className="text-sm">Задач пока нет. Добавьте первую, чтобы начать!</p>
            </div>
          )}
        </div>

        <div className="flex justify-end border-t bg-muted/30 p-4">
          <Button
            type="button"
            variant="ghost"
            className="gap-2 text-muted-foreground hover:text-destructive"
            disabled={!hasCompleted}
            onClick={() => dispatch(clearCompleted())}
          >
            <Trash2 className="h-4 w-4" />
            Удалить выполненные
          </Button>
        </div>
      </div>
    </div>
  )
}
