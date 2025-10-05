import { memo } from "react"

import { setFilter } from "@/entities/todo/model/slice"
import { selectTodoFilter } from "@/entities/todo/model/selectors"
import type { TodoFilter } from "@/entities/todo/model/types"
import { useAppDispatch, useAppSelector } from "@/shared/lib/hooks"
import { Button } from "@/shared/ui/button"

const FILTERS: Array<{ label: string; value: TodoFilter }> = [
  { label: "Все", value: "all" },
  { label: "Активные", value: "active" },
  { label: "Завершённые", value: "completed" },
]

export const TodoFilters = memo(() => {
  const dispatch = useAppDispatch()
  const activeFilter = useAppSelector(selectTodoFilter)

  return (
    <div className="flex flex-wrap gap-2">
      {FILTERS.map((filter) => {
        const isActive = activeFilter === filter.value
        return (
          <Button
            key={filter.value}
            type="button"
            variant={isActive ? "secondary" : "ghost"}
            className={isActive ? "border border-primary/40" : undefined}
            onClick={() => dispatch(setFilter(filter.value))}
          >
            {filter.label}
          </Button>
        )
      })}
    </div>
  )
})

TodoFilters.displayName = "TodoFilters"
