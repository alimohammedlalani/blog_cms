import { useNavigate } from "react-router"
import { useAtom } from "jotai"
import { authAtom } from "@/atoms/auth-atom"
import { Button } from "@/components/ui/button"
import { BookOpen, ArrowRight } from "lucide-react"

export function SignIn() {
  const [, setAuth] = useAtom(authAtom)
  const navigate = useNavigate()

  function handleLogin() {
    setAuth(true)
    navigate("/posts")
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, oklch(0.75 0.004 286.32) 1px, transparent 0)",
          backgroundSize: "32px 32px",
          opacity: 0.4,
        }}
      />

      <div className="page-enter relative w-full max-w-sm">
        <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
          <div className="mb-8 flex flex-col items-center gap-3">
            <div className="flex size-12 items-center justify-center rounded-2xl border border-border bg-primary shadow-sm">
              <BookOpen className="size-6 text-primary-foreground" />
            </div>
            <div className="text-center">
              <p className="text-xs font-medium tracking-widest uppercase text-muted-foreground">
                Blog CMS
              </p>
              <h1 className="mt-1.5 text-2xl font-semibold tracking-tight text-foreground">
                Welcome Back
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Continue to your dashboard
              </p>
            </div>
          </div>

          <div className="mb-6 h-px bg-border" />

          <Button
            id="login-btn"
            onClick={handleLogin}
            className="w-full rounded-xl transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98]"
            size="default"
          >
            Login
            <ArrowRight className="size-3.5" />
          </Button>
        </div>

        <p className="mt-4 text-center text-xs text-muted-foreground">
          Demo mode — no credentials required.
        </p>
      </div>
    </div>
  )
}
