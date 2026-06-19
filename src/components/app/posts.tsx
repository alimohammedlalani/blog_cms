import { useAtom } from "jotai"
import { Link } from "react-router"
import { postsAtom } from "@/atoms/posts-atom"
import { PostCard, EmptyState } from "@/components/cards/post-card"
import { PenSquare } from "lucide-react"

export function Posts() {
  const [posts] = useAtom(postsAtom)

  return (
    <div className="page-enter mx-auto max-w-7xl px-6 py-10">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium tracking-widest uppercase text-muted-foreground">
            Blog CMS
          </p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight text-foreground">
            All Posts
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            {posts.length} {posts.length === 1 ? "article" : "articles"} published
          </p>
        </div>

        <Link
          to="/create-post"
          className="inline-flex items-center rounded-xl self-start sm:self-auto px-4 py-2 text-sm font-medium transition-transform hover:scale-[1.02] active:scale-[0.98]"
        >
          <PenSquare className="size-3.5 mr-2" />
          Create Post
        </Link>
      </div>

      <div className="mb-8 h-px bg-border" />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {posts.length === 0 ? (
          <EmptyState />
        ) : (
          posts.map((post) => <PostCard key={post.id} post={post} />)
        )}
      </div>
    </div>
  )
}
