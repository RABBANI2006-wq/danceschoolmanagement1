# Dance School – React app with Engineering Lab

Run (always on **http://localhost:3000**, set in `.env`):

```bash
npm install
npm start
```

Routes: `/` `/about` `/classes` `/gallery` `/contact` and the **Engineering Lab** at `/lab`:

| Route | Topics |
|---|---|
| `/lab/state` | Context API + useReducer, Zustand, Redux Toolkit |
| `/lab/async` | Promise chaining, Promise.all / race / allSettled, debounce, throttle |
| `/lab/performance` | Custom errors, error boundaries, lazy loading, code splitting, memo, memory leaks |
| `/lab/typescript` | TS basics, functions, interfaces, union / intersection / literal types (`src/lab/ts/*.ts`) |
| `/lab/hooks` | 15 built-in React 18 hooks + 1 custom hook |
| `/lab/es6` `/lab/functions` `/lab/arrays` | ES6+, advanced functions, map / filter / reduce / find / some / every |
| `/lab/async-basics` | sync vs async, callbacks, promises, async/await, try-catch, Fetch API |
| `/lab/storage` `/lab/dom` | localStorage, sessionStorage, JSON, dynamic DOM, delegation, forms |
| `/lab/oop` `/lab/practices` | classes, inheritance, encapsulation, clean code, debugging |

Scripts: `npm start`, `npm run build`, `npm run typecheck` (tsc --noEmit).

## Converted site pages
The former static HTML pages are now React components in `src/site/pages`.

- `/` main menu, `/website/...` website, `/management/...` management screens
- `/home` the existing Material UI app (also `/about`, `/classes`, `/gallery`, `/contact`, `/lab`)

Run with `npm install` then `npm start`.
