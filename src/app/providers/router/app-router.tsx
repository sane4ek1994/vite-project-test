import type { ReactNode } from "react"
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom"

import { selectIsAuthenticated } from "@/features/auth/model/selectors"
import { AuthPage } from "@/pages/auth"
import { TodosPage } from "@/pages/todos"
import { useAppSelector } from "@/shared/lib/hooks"

interface ProtectedRouteProps {
  children: ReactNode
}

const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const isAuthenticated = useAppSelector(selectIsAuthenticated)

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  return <>{children}</>
}

const RedirectToRelevant = () => {
  const isAuthenticated = useAppSelector(selectIsAuthenticated)

  return <Navigate to={isAuthenticated ? "/" : "/login"} replace />
}

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<AuthPage />} />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <TodosPage />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<RedirectToRelevant />} />
      </Routes>
    </BrowserRouter>
  )
}
