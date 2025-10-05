import { NotebookPen } from "lucide-react"

import { LoginForm } from "@/features/auth"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared/ui/card"

export const AuthCard = () => {
  return (
    <Card className="w-full max-w-md border-border/60 bg-background/80 backdrop-blur">
      <CardHeader className="space-y-2">
        <div className="flex items-center gap-2 text-primary">
          <NotebookPen className="h-5 w-5" />
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">Focus</span>
        </div>
        <CardTitle className="text-2xl">Список задач</CardTitle>
        <CardDescription>Придумайте любой email и пароль — это фейковая авторизация :)</CardDescription>
      </CardHeader>
      <CardContent>
        <LoginForm />
      </CardContent>
    </Card>
  )
}
