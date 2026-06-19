import { useAtom } from "jotai"
import { Navigate, Outlet } from "react-router"
import { authAtom } from "@/atoms/auth-atom"
import { Navbar } from "@/components/layout/navbar"

export function AuthLayout() {
  const [isAuth] = useAtom(authAtom)

  if (!isAuth) {
    return <Navigate to="/login" replace />
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Outlet />
      </main>
    </div>
  )
}
