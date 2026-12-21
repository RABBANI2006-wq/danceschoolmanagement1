import { catalog } from '../data/classes';
import { NetworkError } from '../utils/errors';

export const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Simulated "server" call used by the Redux Toolkit async thunk.
export async function fetchClassCatalog({ simulateFailure = false } = {}) {
  await wait(900);
  if (simulateFailure) throw new NetworkError('Catalog service unreachable (simulated)');
  return catalog;
}

// Simulated search endpoint (used by the debounce demo).
export async function searchCatalog(query) {
  await wait(250);
  const q = query.trim().toLowerCase();
  return catalog.filter((c) => c.title.toLowerCase().includes(q) || c.style.toLowerCase().includes(q));
}

// A cancellable-looking task that resolves/rejects after `ms` — used by the Promise demos.
export function task(name, ms, { fail = false } = {}) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (fail) reject(new NetworkError(`${name} failed after ${ms}ms`));
      else resolve({ name, ms });
    }, ms);
  });
}
