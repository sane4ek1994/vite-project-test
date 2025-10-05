import { LogOut } from "lucide-react"

import { logout } from "@/features/auth/model/slice"
import { selectAuthUser } from "@/features/auth/model/selectors"
import { TodoBoard } from "@/widgets/todo-board"
import { useAppDispatch, useAppSelector } from "@/shared/lib/hooks"
import { Button } from "@/shared/ui/button"

export const TodosPage = () => {
  const dispatch = useAppDispatch()
  const user = useAppSelector(selectAuthUser)

  return (
    <section className="min-h-screen bg-muted/40 py-12">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4">
        <header className="flex flex-col gap-2 rounded-xl border bg-background px-6 py-4 shadow sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs uppercase tracking-wide text-muted-foreground">Добро пожаловать</p>
            <h1 className="text-2xl font-semibold leading-tight">{user?.name ?? "Безымянный герой"}</h1>
            {user?.email ? <p className="text-sm text-muted-foreground">{user.email}</p> : null}
          </div>
          <Button variant="outline" className="mt-2 gap-2 sm:mt-0" onClick={() => dispatch(logout())}>
            <LogOut className="h-4 w-4" />
            Выйти
          </Button>
        </header>

        <TodoBoard />
      </div>
    </section>
  )
}
