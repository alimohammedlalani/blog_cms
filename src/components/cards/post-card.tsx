import { useState } from "react"
import { useAtom } from "jotai"
import { Link, useNavigate } from "react-router"
import { postsAtom } from "@/atoms/posts-atom"
import type { Post } from "@/types/post"
import { Button } from "@/components/ui/button"
import {
  PenSquare,
  Trash2,
  Pencil,
  ArrowRight,
  User,
  Tag,
  AlertTriangle,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface PostCardProps {
  post: Post
}

export function PostCard({ post }: PostCardProps) {
  const [, setPosts] = useAtom(postsAtom)
  const navigate = useNavigate()
  const [confirming, setConfirming] = useState(false)

  const excerpt = post.content
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 130)

  function handleDelete() {
    setPosts((prev) => prev.filter((p) => p.id !== post.id))
  }

  const formattedDate = post.createdAt
    ? new Date(post.createdAt).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : null

  return (
    <article className="card-hover group flex flex-col rounded-2xl border border-border bg-card shadow-sm">
      <div className="flex flex-1 flex-col gap-4 p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-col gap-2 flex-1 min-w-0">
            {post.category && (
              <span className="inline-flex w-fit items-center gap-1 rounded-full border border-border bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                <Tag className="size-2.5" />
                {post.category}
              </span>
            )}
            <h2 className="text-base font-semibold leading-snug tracking-tight text-foreground line-clamp-2 transition-colors group-hover:text-primary">
              {post.title}
            </h2>
          </div>

          <div className="flex shrink-0 items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
            <button
              type="button"
              onClick={() => navigate(`/edit-post/${post.id}`)}
              title="Edit post"
              className="flex size-7 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <Pencil className="size-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setConfirming(true)}
              title="Delete post"
              className="flex size-7 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
            >
              <Trash2 className="size-3.5" />
            </button>
          </div>
        </div>

        <p className="flex-1 text-sm leading-relaxed text-muted-foreground line-clamp-3">
          {excerpt}
          {excerpt.length >= 130 ? "…" : ""}
        </p>

        {confirming && (
          <div className="flex items-center gap-2 rounded-xl border border-destructive/30 bg-destructive/5 px-3 py-2.5">
            <AlertTriangle className="size-3.5 shrink-0 text-destructive" />
            <p className="flex-1 text-xs text-destructive">Delete this post?</p>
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

        <div
          className={cn(
            "flex items-center justify-between border-t border-border pt-4",
            confirming && "opacity-50 pointer-events-none"
          )}
        >
          <div className="flex flex-col gap-0.5">
            <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
              <User className="size-3" />
              {post.author}
            </div>
            {formattedDate && (
              <p className="text-xs text-muted-foreground/60">{formattedDate}</p>
            )}
          </div>

          <Button
            asChild
            variant="ghost"
            size="sm"
            className="rounded-lg text-xs transition-transform hover:scale-[1.03]"
          >
            <Link to={`/posts/${post.slug}`}>
              Read More
              <ArrowRight className="ml-1 size-3" />
            </Link>
          </Button>
        </div>
      </div>
    </article>
  )
}

export function EmptyState() {
  return (
    <div className="col-span-full flex flex-col items-center gap-5 rounded-2xl border border-dashed border-border bg-muted/30 px-6 py-16 text-center">
      <div className="flex size-12 items-center justify-center rounded-2xl border border-border bg-card shadow-sm">
        <PenSquare className="size-6 text-muted-foreground" />
      </div>
      <div>
        <p className="text-sm font-semibold text-foreground">No posts yet</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Create your first post to get started.
        </p>
      </div>
      <Button asChild size="sm" className="rounded-xl">
        <Link to="/create-post">Create Post</Link>
      </Button>
    </div>
  )
}
