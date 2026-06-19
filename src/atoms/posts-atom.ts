import { atomWithStorage } from "jotai/utils"
import type { Post } from "@/types/post"
import { posts as seedPosts } from "@/data/posts"

export const postsAtom = atomWithStorage<Post[]>("blog-cms-posts", seedPosts)
