const sections = [
  { title: 'Code reusability', tag: 'DRY · pure functions', description: 'Write the logic once, parameterise what changes.',
    fn: () => {
      const applyDiscount = (price, pct) => Math.round(price * (1 - pct / 100));
      const firstResult = applyDiscount(1300, 10);
      const secondResult = applyDiscount(1300, 10);
      return [['Kathak, 10% off', applyDiscount(1300, 10)], ['Hip Hop, 25% off', applyDiscount(1400, 25)], ['pure: same input → same output', firstResult === secondResult]];
    } },
  { title: 'Modular programming', tag: 'small modules · single responsibility', description: 'This app already splits into utils/, hooks/, store/ and api/. A module exposes a small public API and hides the rest.',
    fn: () => {
      const cart = (() => { const items = []; return { add: (x) => items.push(x), count: () => items.length }; })();
      cart.add('Kathak'); cart.add('Hip Hop');
      return [['public API only', Object.keys(cart).join(', ')], ['items hidden inside', String(cart.items)], ['count()', cart.count()]];
    } },
  { title: 'Debugging techniques', tag: 'console.table · console.time · stack traces', description: 'Open DevTools to see console.table and console.time. Errors carry a stack you can read.',
    fn: () => {
      console.table([{ class: 'Kathak', price: 1300 }, { class: 'Hip Hop', price: 1400 }]);
      console.time('sum'); const s = Array.from({ length: 1e6 }, (_, i) => i).reduce((a, b) => a + b, 0); console.timeEnd('sum');
      const where = new Error('trace me').stack.split('\n')[1].trim().slice(0, 60);
      return [['sum of 1e6 ints', s], ['top stack frame', where], ['also try', 'debugger; breakpoints, Network tab, React DevTools']];
    } },
  { title: 'Clean code practices', tag: 'naming · early return · no magic numbers', description: 'Same behaviour, far easier to read.',
    fn: () => {
      const bad = (a, b) => { if (a) { if (b > 17) { return a * 0.9; } else { return a; } } else { return 0; } };
      const SENIOR_DISCOUNT = 0.9, ADULT_AGE = 18;
      const feeFor = (price, age) => {
        if (!price) return 0;
        return age >= ADULT_AGE ? price * SENIOR_DISCOUNT : price;
      };
      return [['unclear: bad(1300, 20)', bad(1300, 20)], ['clear: feeFor(1300, 20)', feeFor(1300, 20)], ['guideline', 'one job per function, descriptive names, constants, early returns']];
    } },
];
export default sections;
