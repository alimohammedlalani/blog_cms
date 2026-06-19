import { StrictMode } from "react"
import ReactDOM from "react-dom/client"
import { BrowserRouter, Routes, Route, Navigate } from "react-router"
import { Provider as JotaiProvider } from "jotai"

import "./index.css"
import { ThemeProvider } from "@/components/theme-provider"

import { Home } from "@/components/app/home"
import { SignIn } from "@/components/app/sign-in"
import { Posts } from "@/components/app/posts"
import { CreatePost } from "@/components/app/create-posts"
import { EditPost } from "@/components/app/edit-post"
import { RenderPost } from "@/components/app/render-post"
import { AuthLayout } from "@/components/app/auth-layout"

const root = document.getElementById("root")

ReactDOM.createRoot(root!).render(
  <StrictMode>
    <JotaiProvider>
      <BrowserRouter>
        <ThemeProvider defaultTheme="system" storageKey="blog-cms-theme">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<SignIn />} />

            <Route element={<AuthLayout />}>
              <Route path="/posts" element={<Posts />} />
              <Route path="/posts/:slug" element={<RenderPost />} />
              <Route path="/create-post" element={<CreatePost />} />
              <Route path="/edit-post/:id" element={<EditPost />} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </ThemeProvider>
      </BrowserRouter>
    </JotaiProvider>
  </StrictMode>,
)
