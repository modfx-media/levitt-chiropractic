import { AsyncLocalStorage } from "node:async_hooks";

const draftScope = new AsyncLocalStorage<true>();

/**
 * Runs designed-page loaders against Payload drafts. Only the dynamic
 * `/next/draft` preview route enters this scope, so public pages never read
 * draft state and stay on the cached published reads.
 */
export function withDraftScope<T>(fn: () => Promise<T>): Promise<T> {
  return draftScope.run(true, fn);
}

export function inDraftScope(): boolean {
  return draftScope.getStore() === true;
}
