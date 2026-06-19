import { useState } from "react"
import { useAtom } from "jotai"
import { useNavigate } from "react-router"
import { postsAtom } from "@/atoms/posts-atom"
import { EditorWrapper } from "@/components/editor/editor-wrapper"
import { Button } from "@/components/ui/button"
import type { Post } from "@/types/post"
import { ArrowLeft, Send } from "lucide-react"

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
}

export function CreatePost() {
  const navigate = useNavigate()
  const [, setPosts] = useAtom(postsAtom)

  const [title, setTitle] = useState("")
  const [author, setAuthor] = useState("")
  const [category, setCategory] = useState("")
  const [content, setContent] = useState("")

  function handlePublish() {
    if (!title.trim()) return

    const newPost: Post = {
      id: crypto.randomUUID(),
      title: title.trim(),
      author: author.trim() || "Anonymous",
      slug: slugify(title.trim()) || crypto.randomUUID(),
      content,
      category: category.trim() || undefined,
      createdAt: new Date().toISOString(),
    }

    setPosts((prev) => [newPost, ...prev])
    navigate("/posts")
  }

  const inputClass =
    "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 outline-none transition-shadow focus:ring-2 focus:ring-ring/30"

  const labelClass =
    "block text-xs font-medium tracking-wider uppercase text-muted-foreground"

  return (
    <div className="page-enter mx-auto max-w-3xl px-6 py-10">
      <button
        type="button"
        onClick={() => navigate("/posts")}
        className="mb-8 flex items-center gap-1.5 text-xs font-medium tracking-wider uppercase text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-3.5" />
        Back to Posts
      </button>

      <div className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">
          Create New Post
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Write and publish a new article to your collection.
        </p>
      </div>

      <div className="flex flex-col gap-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <label htmlFor="post-title" className={labelClass}>
              Title <span className="text-destructive">*</span>
            </label>
            <input
              id="post-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter a compelling title…"
              className={inputClass}
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="post-author" className={labelClass}>
              Author
            </label>
            <input
              id="post-author"
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="Your name…"
              className={inputClass}
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="post-category" className={labelClass}>
            Category
          </label>
          <input
            id="post-category"
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="e.g. Technology, Design, Development…"
            className={inputClass}
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className={labelClass}>Content</label>
          <EditorWrapper
            onChange={(html) => setContent(html)}
            placeholder="Start writing your article…"
          />
        </div>

        <div className="h-px bg-border" />

        <div className="flex items-center justify-between">
          <p className="text-xs text-muted-foreground">
            {title.trim() ? "" : "A title is required to publish."}
          </p>
          <Button
            id="publish-btn"
            size="default"
            onClick={handlePublish}
            disabled={!title.trim()}
            className="rounded-xl transition-transform hover:scale-[1.02] active:scale-[0.98]"
          >
            <Send className="size-3.5" />
            Publish Post
          </Button>
        </div>
      </div>
    </div>
  )
}
