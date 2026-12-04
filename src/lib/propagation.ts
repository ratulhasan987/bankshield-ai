import { edges } from './data';

/** Attack wave per component: root = 0, direct dependents = 1, and so on. */
export function depths(root: string): Record<string, number> {
  const d: Record<string, number> = { [root]: 0 };
  let queue = [root];
  while (queue.length) {
    const next: string[] = [];
    for (const b of queue)
      for (const [a, c] of edges)
        if (c === b && !(a in d)) { d[a] = d[b] + 1; next.push(a); }
    queue = next;
  }
  return d;
}
export const maxDepth = (d: Record<string, number>) => Math.max(...Object.values(d));