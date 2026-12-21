// Hand-written debounce / throttle (no lodash) so the logic is easy to explain in interviews.

// Debounce: wait until the caller has been quiet for `wait` ms, then run once.
export function debounce(fn, wait = 300) {
  let timer;
  const debounced = (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), wait);
  };
  debounced.cancel = () => clearTimeout(timer);
  return debounced;
}

// Throttle: run at most once per `limit` ms (leading edge), ignore the rest.
export function throttle(fn, limit = 1000) {
  let lastRun = 0;
  return (...args) => {
    const now = Date.now();
    if (now - lastRun >= limit) {
      lastRun = now;
      fn(...args);
    }
  };
}
