import { useState } from "react"
import { useParams, useNavigate } from "react-router"
import { useAtom } from "jotai"
import { postsAtom } from "@/atoms/posts-atom"
import { Button } from "@/components/ui/button"
import {
  ArrowLeft,
  User,
  Pencil,
  Trash2,
  Tag,
  AlertTriangle,
} from "lucide-react"

export function RenderPost() {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()
  const [posts, setPosts] = useAtom(postsAtom)
  const [confirming, setConfirming] = useState(false)

  const post = posts.find((p) => p.slug === slug)

  if (!post) {
    return (
      <div className="page-enter mx-auto max-w-3xl px-6 py-24 text-center">
        <p className="text-5xl font-semibold text-muted-foreground/40">404</p>
        <p className="mt-3 text-sm text-muted-foreground">Post not found.</p>
        <Button
          variant="outline"
          size="sm"
          className="mt-6 rounded-xl"
          onClick={() => navigate("/posts")}
        >
          <ArrowLeft className="size-3.5" />
          Back to Posts
        </Button>
      </div>
    )
  }

  function handleDelete() {
    setPosts((prev) => prev.filter((p) => p.id !== post!.id))
    navigate("/posts")
  }

  const formattedDate = post.createdAt
    ? new Date(post.createdAt).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      })
    : null

  return (
    <div className="page-enter mx-auto max-w-3xl px-6 py-10">
      <div className="mb-8 flex items-center justify-between">
        <button
          type="button"
          onClick={() => navigate("/posts")}
          className="flex items-center gap-1.5 text-xs font-medium tracking-wider uppercase text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" />
          All Posts
        </button>

        <div className="flex items-center gap-1.5">
          <Button
            variant="outline"
            size="sm"
            className="rounded-xl gap-1.5"
            onClick={() => navigate(`/edit-post/${post.id}`)}
          >
            <Pencil className="size-3.5" />
            Edit
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="rounded-xl gap-1.5 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
            onClick={() => setConfirming(true)}
          >
            <Trash2 className="size-3.5" />
            Delete
          </Button>
        </div>
      </div>

      {confirming && (
        <div className="mb-6 flex items-center gap-3 rounded-2xl border border-destructive/30 bg-destructive/5 px-4 py-3">
          <AlertTriangle className="size-4 shrink-0 text-destructive" />
          <p className="flex-1 text-sm text-destructive">
            Permanently delete this post?
          </p>
          <button
            type="button"
            onClick={() => setConfirming(false)}
            className="text-xs font-medium text-muted-foreground hover:text-foreground"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleDelete}
            className="text-xs font-semibold text-destructive hover:underline"
          >
            Delete
          </button>
        </div>
      )}

      <header className="mb-8">
        {post.category && (
          <span className="mb-3 inline-flex items-center gap-1 rounded-full border border-border bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
            <Tag className="size-2.5" />
            {post.category}
          </span>
        )}

        <h1 className="mt-2 text-4xl font-semibold leading-tight tracking-tight text-foreground">
          {post.title}
        </h1>

        <div className="mt-5 flex items-center gap-3 border-t border-border pt-5">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-border bg-muted text-sm font-semibold text-foreground uppercase">
            {post.author.charAt(0)}
          </div>
          <div>
            <p className="text-sm font-medium text-foreground">{post.author}</p>
            {formattedDate && (
              <p className="text-xs text-muted-foreground">{formattedDate}</p>
            )}
          </div>
        </div>
      </header>

      <div className="mb-8 h-px bg-border" />

      <article
        className="max-w-none text-foreground
          [&_h1]:mb-4 [&_h1]:text-2xl [&_h1]:font-semibold [&_h1]:tracking-tight [&_h1]:text-foreground
          [&_h2]:mb-3 [&_h2]:mt-10 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:tracking-tight [&_h2]:text-foreground
          [&_h3]:mb-2 [&_h3]:mt-7 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-foreground
          [&_p]:mb-5 [&_p]:text-base [&_p]:leading-8 [&_p]:text-foreground/85
          [&_ul]:mb-5 [&_ul]:list-disc [&_ul]:pl-6 [&_ul>li]:mb-2 [&_ul>li]:leading-7 [&_ul>li]:text-foreground/85
          [&_ol]:mb-5 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol>li]:mb-2 [&_ol>li]:leading-7 [&_ol>li]:text-foreground/85
          [&_blockquote]:my-7 [&_blockquote]:rounded-r-xl [&_blockquote]:border-l-4 [&_blockquote]:border-primary/50 [&_blockquote]:bg-muted/40 [&_blockquote]:px-5 [&_blockquote]:py-3 [&_blockquote]:italic [&_blockquote]:text-muted-foreground
          [&_code]:rounded-lg [&_code]:bg-muted [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:text-xs [&_code]:font-mono [&_code]:text-foreground
          [&_pre]:my-5 [&_pre]:overflow-x-auto [&_pre]:rounded-2xl [&_pre]:bg-muted [&_pre]:p-5
          [&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_pre_code]:text-sm
          [&_hr]:my-8 [&_hr]:border-border
          [&_strong]:font-semibold [&_strong]:text-foreground
          [&_em]:italic [&_em]:text-foreground/80
          [&_mark]:rounded [&_mark]:bg-primary/15 [&_mark]:px-0.5"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />

      <div className="mt-12 flex items-center justify-between border-t border-border pt-8">
        <Button
          variant="outline"
          size="sm"
          onClick={() => navigate("/posts")}
          className="rounded-xl"
        >
          <ArrowLeft className="size-3.5" />
          All Posts
        </Button>

        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate(`/edit-post/${post.id}`)}
          className="rounded-xl gap-1.5 text-muted-foreground"
        >
          <Pencil className="size-3.5" />
          Edit Post
        </Button>
      </div>
    </div>
  )
}
