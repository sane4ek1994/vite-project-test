import { Plus } from "lucide-react"
import { useState, type FormEvent } from "react"

import { addTodo } from "@/entities/todo/model/slice"
import { useAppDispatch } from "@/shared/lib/hooks"
import { Button } from "@/shared/ui/button"
import { Input } from "@/shared/ui/input"

export const AddTodoForm = () => {
  const dispatch = useAppDispatch()
  const [value, setValue] = useState("")

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const trimmed = value.trim()
    if (!trimmed) {
      return
    }
    dispatch(addTodo(trimmed))
    setValue("")
  }

  return (
    <form className="flex flex-col gap-2 sm:flex-row" onSubmit={handleSubmit}>
      <Input
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Запишите новую задачу"
        className="flex-1"
      />
      <Button type="submit" className="gap-2 sm:w-auto">
        <Plus className="h-4 w-4" />
        Добавить
      </Button>
    </form>
  )
}
