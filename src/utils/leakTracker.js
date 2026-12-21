// Tiny external store that counts live timers / listeners created through it.
// Used by the "Memory leak basics" demo so the leak is *visible* in the UI.
let active = 0;
const listeners = new Set();
const emit = () => listeners.forEach((l) => l());

export const leakTracker = {
  subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  getSnapshot: () => active,
  setInterval(fn, ms) {
    active += 1;
    emit();
    const id = window.setInterval(fn, ms);
    return () => {
      window.clearInterval(id);
      active -= 1;
      emit();
    };
  },
  reset() {
    active = 0;
    emit();
  },
};
