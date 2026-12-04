import { edges, nodes, impact } from './data';

// Mock assumption: these components have a hot standby, so dependents keep running if they are isolated.
export const standby = new Set(['txdb', 'custdb', 'api', 'auth']);

/** Without isolation: compromise moves along network links in both directions (max 3 hops). */
export function spread(root: string, hops = 3): Record<string, number> {
  const d: Record<string, number> = { [root]: 0 };
  let q = [root];
  for (let h = 1; h <= hops; h++) {
    const next: string[] = [];
    for (const x of q)
      for (const [a, b] of edges) {
        const o = a === x ? b : b === x ? a : null;
        if (o && !(o in d)) { d[o] = h; next.push(o); }
      }
    q = next;
  }
  return d;
}

/** With isolation: colour every node by what happens to it. */
export function protect(root: string): Record<string, string> {
  const dependents = impact(root);
  const t: Record<string, string> = {};
  for (const n of nodes)
    t[n.id] = n.id === root ? '#ef4444' : dependents.has(n.id) ? (standby.has(root) ? '#22d3ee' : '#f59e0b') : '#22c55e';
  return t;
}