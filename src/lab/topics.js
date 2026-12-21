// One entry per extra Lab page. Each demo module is code-split and only downloaded when opened.
export const topics = {
  es6: { label: 'ES6+ Features', eyebrow: 'MODERN JAVASCRIPT', title: 'ES6+ features', blurb: 'Destructuring, spread & rest, template literals, optional chaining and modules.', load: () => import('./demos/es6') },
  functions: { label: 'Advanced Functions', eyebrow: 'FUNCTIONS', title: 'Advanced functions', blurb: 'Arrow functions, callbacks, higher-order functions, closures and call / apply / bind.', load: () => import('./demos/functions') },
  arrays: { label: 'Array Methods', eyebrow: 'ARRAYS', title: 'Advanced array methods', blurb: 'map, filter, reduce, find, some and every, run on the real class catalog.', load: () => import('./demos/arrays') },
  'async-basics': { label: 'Async Fundamentals', eyebrow: 'ASYNCHRONOUS JAVASCRIPT', title: 'Sync vs async, promises, async/await & fetch', blurb: 'The event loop order, callbacks, promises, async/await, try-catch and the Fetch API.', load: () => import('./demos/asyncBasics') },
  storage: { label: 'Storage & JSON', eyebrow: 'BROWSER APIS', title: 'Browser storage and JSON handling', blurb: 'localStorage, sessionStorage, JSON.parse and JSON.stringify.', load: () => import('./demos/storage') },
  dom: { label: 'DOM', eyebrow: 'ADVANCED DOM', title: 'Advanced DOM concepts', blurb: 'Dynamic elements, event delegation, traversal and form handling, running on real DOM nodes.', load: () => import('./demos/dom') },
  oop: { label: 'OOP', eyebrow: 'OBJECT-ORIENTED JS', title: 'JavaScript OOP', blurb: 'Classes, constructors, inheritance and encapsulation with private fields.', load: () => import('./demos/oop') },
  practices: { label: 'Best Practices', eyebrow: 'CLEAN CODE', title: 'JavaScript best practices', blurb: 'Reusability, modular programming, debugging techniques and clean code.', load: () => import('./demos/practices') },
};
