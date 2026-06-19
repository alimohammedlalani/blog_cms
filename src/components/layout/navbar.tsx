import { useAtom } from "jotai"
import { Link, useNavigate, useLocation } from "react-router"
import { authAtom } from "@/atoms/auth-atom"
import { Button } from "@/components/ui/button"
import { FileText, PenSquare, LogOut, BookOpen } from "lucide-react"
import { cn } from "@/lib/utils"

export function Navbar() {
  const [, setAuth] = useAtom(authAtom)
  const navigate = useNavigate()
  const location = useLocation()

  function handleLogout() {
    setAuth(false)
    navigate("/login")
  }

  const navLinks = [
    { to: "/posts", label: "Posts", icon: FileText },
    { to: "/create-post", label: "Create Post", icon: PenSquare },
  ]

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/90 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-6">
        <Link
          to="/posts"
          className="flex items-center gap-2 font-semibold text-foreground transition-opacity hover:opacity-70"
        >
          <div className="flex size-7 items-center justify-center rounded-lg bg-primary">
            <BookOpen className="size-3.5 text-primary-foreground" />
          </div>
          <span className="text-sm tracking-widest uppercase">Blog CMS</span>
        </Link>

        <nav className="flex items-center gap-0.5">
          {navLinks.map(({ to, label, icon: Icon }) => {
            const isActive = location.pathname === to
            return (
              <Link
                key={to}
                to={to}
                className={cn(
                  "flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium tracking-wider uppercase transition-all duration-150",
                  isActive
                    ? "bg-muted text-foreground"
                    : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                )}
              >
                <Icon className="size-3.5" />
                {label}
              </Link>
            )
          })}

          <div className="mx-2 h-4 w-px bg-border" />

          <Button
            variant="ghost"
            size="sm"
            onClick={handleLogout}
            className="rounded-lg text-muted-foreground transition-all hover:bg-destructive/10 hover:text-destructive"
          >
            <LogOut className="size-3.5" />
            Logout
          </Button>
        </nav>
      </div>
    </header>
  )
}
