import { useState, useEffect } from "react"
import { useAtom } from "jotai"
import { useNavigate, useParams } from "react-router"
import { postsAtom } from "@/atoms/posts-atom"
import { EditorWrapper } from "@/components/editor/editor-wrapper"
import { Button } from "@/components/ui/button"
import type { Post } from "@/types/post"
import { ArrowLeft, Save } from "lucide-react"

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
}

export function EditPost() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [posts, setPosts] = useAtom(postsAtom)

  const existing = posts.find((p) => p.id === id)

  const [title, setTitle] = useState(existing?.title ?? "")
  const [author, setAuthor] = useState(existing?.author ?? "")
  const [category, setCategory] = useState(existing?.category ?? "")
  const [content, setContent] = useState(existing?.content ?? "")

  useEffect(() => {
    if (!existing) navigate("/posts", { replace: true })
  }, [existing, navigate])

  if (!existing) return null

  function handleSave() {
    if (!title.trim()) return

    const updated: Post = {
      ...existing!,
      title: title.trim(),
      author: author.trim() || "Anonymous",
      slug: slugify(title.trim()) || existing!.slug,
      content,
      category: category.trim() || undefined,
    }

    setPosts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)))
    navigate(`/posts/${updated.slug}`)
  }

  const inputClass =
    "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 outline-none transition-shadow focus:ring-2 focus:ring-ring/30"

  const labelClass =
    "block text-xs font-medium tracking-wider uppercase text-muted-foreground"

  return (
    <div className="page-enter mx-auto max-w-3xl px-6 py-10">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="mb-8 flex items-center gap-1.5 text-xs font-medium tracking-wider uppercase text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-3.5" />
        Back
      </button>

      <div className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">
          Edit Post
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Update your article and save changes.
        </p>
      </div>

      <div className="flex flex-col gap-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <label htmlFor="edit-title" className={labelClass}>
              Title <span className="text-destructive">*</span>
            </label>
            <input
              id="edit-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Post title…"
              className={inputClass}
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="edit-author" className={labelClass}>
              Author
            </label>
            <input
              id="edit-author"
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="Your name…"
              className={inputClass}
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="edit-category" className={labelClass}>
            Category
          </label>
          <input
            id="edit-category"
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="e.g. Technology, Design…"
            className={inputClass}
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className={labelClass}>Content</label>
          <EditorWrapper
            content={content}
            onChange={(html) => setContent(html)}
            placeholder="Write your article…"
          />
        </div>

        <div className="h-px bg-border" />

        <div className="flex items-center justify-between">
          <p className="text-xs text-muted-foreground">
            {title.trim() ? "" : "A title is required to save."}
          </p>
          <Button
            id="save-btn"
            size="default"
            onClick={handleSave}
            disabled={!title.trim()}
            className="rounded-xl transition-transform hover:scale-[1.02] active:scale-[0.98]"
          >
            <Save className="size-3.5" />
            Save Changes
          </Button>
        </div>
      </div>
    </div>
  )
}
