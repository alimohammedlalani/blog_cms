import { atomWithStorage } from "jotai/utils"

export const authAtom = atomWithStorage<boolean>("blog-cms-auth", false)
