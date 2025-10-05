import { useEffect } from "react"
import { useNavigate } from "react-router-dom"

import { selectIsAuthenticated } from "@/features/auth/model/selectors"
import { useAppSelector } from "@/shared/lib/hooks"
import { AuthCard } from "@/widgets/auth-card"

export const AuthPage = () => {
  const navigate = useNavigate()
  const isAuthenticated = useAppSelector(selectIsAuthenticated)

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/", { replace: true })
    }
  }, [isAuthenticated, navigate])

  return (
    <section className="flex min-h-screen items-center justify-center bg-muted">
      <AuthCard />
    </section>
  )
}
