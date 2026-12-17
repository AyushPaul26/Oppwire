import type { PostFlags } from '../data/types';

/** Keep saved posts from the already-visible collection, including completed ones. */
export function savedPosts<T extends { id: string }>(visible: readonly T[], flags: Readonly<Record<string, PostFlags>>): T[] {
  return visible.filter((post) => flags[post.id]?.saved);
}
