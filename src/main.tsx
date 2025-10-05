import { StrictMode } from "react"
import { createRoot } from "react-dom/client"

import "@/app/styles/index.css"
import { App } from "@/app/App"
import { StoreProvider } from "@/app/providers/store"

const rootElement = document.getElementById("root")!

createRoot(rootElement).render(
  <StrictMode>
    <StoreProvider>
      <App />
    </StoreProvider>
  </StrictMode>,
)
