import { useNavigate } from "react-router"
import { Button } from "@/components/ui/button"
import { BookOpen, ArrowRight, Sparkles } from "lucide-react"

const features = [
  "Rich Text Editor",
  "Instant Publishing",
  "Persisted Locally",
  "Clean Minimal UI",
]

export function Home() {
  const navigate = useNavigate()

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-background px-6">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, oklch(0.75 0.004 286.32) 1px, transparent 0)",
          backgroundSize: "32px 32px",
          opacity: 0.5,
        }}
      />

      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/3 -z-10 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-3xl"
      />

      <div className="page-enter relative flex flex-col items-center gap-10 text-center">
        <div className="flex flex-col items-center gap-4">
          <div className="flex size-14 items-center justify-center rounded-2xl border border-border bg-card shadow-sm">
            <BookOpen className="size-7 text-primary" />
          </div>

          <div className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted px-3 py-1">
            <Sparkles className="size-3 text-muted-foreground" />
            <span className="text-xs font-medium text-muted-foreground">
              Your personal publishing studio
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <h1 className="text-5xl font-semibold tracking-tight text-foreground sm:text-6xl">
            Write. Manage.
            <br />
            <span className="text-muted-foreground">Publish.</span>
          </h1>
          <p className="mx-auto max-w-md text-base leading-relaxed text-muted-foreground">
            A lightweight content management system built for writers who care
            about their craft. No distractions, just writing.
          </p>
        </div>

        <Button
          id="get-started-btn"
          size="lg"
          onClick={() => navigate("/login")}
          className="rounded-xl gap-2 px-8 transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98]"
        >
          Get Started
          <ArrowRight className="size-4" />
        </Button>

        <div className="flex flex-wrap items-center justify-center gap-2">
          {features.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-border bg-card px-4 py-1.5 text-xs font-medium text-muted-foreground shadow-sm"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
