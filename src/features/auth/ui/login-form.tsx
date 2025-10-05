import { Loader2, Lock, Mail } from "lucide-react"
import { useEffect, useState, type FormEvent } from "react"

import { fakeLogin } from "@/features/auth/model/services/fakeLogin"
import { resetAuthError } from "@/features/auth/model/slice"
import { selectAuthError, selectAuthStatus } from "@/features/auth/model/selectors"
import { useAppDispatch, useAppSelector } from "@/shared/lib/hooks"
import { Button } from "@/shared/ui/button"
import { Input } from "@/shared/ui/input"
import { Label } from "@/shared/ui/label"

export const LoginForm = () => {
  const dispatch = useAppDispatch()
  const status = useAppSelector(selectAuthStatus)
  const error = useAppSelector(selectAuthError)

  const [email, setEmail] = useState("alex@example.com")
  const [password, setPassword] = useState("1234")

  const isLoading = status === "loading"

  useEffect(() => {
    return () => {
      dispatch(resetAuthError())
    }
  }, [dispatch])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (isLoading) {
      return
    }

    dispatch(fakeLogin({ email, password }))
  }

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <div className="grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="email">Email</Label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="email"
              autoComplete="email"
              className="pl-9"
              placeholder="you@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </div>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="password">Пароль</Label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="password"
              type="password"
              autoComplete="current-password"
              className="pl-9"
              placeholder="••••••"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </div>
        </div>
      </div>

      {error ? <p className="text-sm font-medium text-destructive">{error}</p> : null}

      <Button type="submit" className="w-full gap-2" disabled={isLoading}>
        {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
        Войти
      </Button>
    </form>
  )
}
