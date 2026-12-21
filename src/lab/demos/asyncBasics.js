import { wait } from '../../api/mockApi';

const sections = [
  { title: 'Synchronous vs asynchronous', tag: 'event loop', description: 'Sync code runs first, then promise microtasks, then timers.',
    fn: () => new Promise((resolve) => {
      const log = [];
      log.push('1. sync start');
      setTimeout(() => { log.push('4. setTimeout (macrotask)'); resolve([['execution order', log.join('\n')]]); }, 0);
      Promise.resolve().then(() => log.push('3. promise .then (microtask)'));
      log.push('2. sync end');
    }) },
  { title: 'Callbacks', tag: 'callback hell', description: 'Nested callbacks work, but quickly become hard to read.',
    fn: () => new Promise((resolve) => {
      const getUser = (cb) => setTimeout(() => cb({ id: 1 }), 100);
      const getOrders = (id, cb) => setTimeout(() => cb([`order-${id}-a`, `order-${id}-b`]), 100);
      getUser((u) => getOrders(u.id, (orders) => resolve([['user → orders', orders.join(', ')]])));
    }) },
  { title: 'Promises', tag: 'then · catch · finally', description: 'A promise is a value that arrives later.',
    fn: () => new Promise((res, rej) => setTimeout(() => (Math.random() > 2 ? rej(new Error('x')) : res(1200)), 200))
      .then((price) => price * 2).finally(() => 'cleanup').then((v) => [['resolved and doubled', v]]) },
  { title: 'async / await', tag: 'sequential vs parallel', description: 'Promise code that reads top to bottom. Await in parallel with Promise.all.',
    fn: async () => {
      let s = performance.now();
      await wait(200); await wait(200);
      const seq = Math.round(performance.now() - s);
      s = performance.now();
      await Promise.all([wait(200), wait(200)]);
      return [['sequential awaits', `${seq} ms`], ['parallel (Promise.all)', `${Math.round(performance.now() - s)} ms`]];
    } },
  { title: 'Error handling with try / catch', tag: 'async errors', description: 'try/catch works with await. finally always runs.',
    fn: async () => {
      const risky = async () => { await wait(50); throw new TypeError('Payment gateway down'); };
      const out = [];
      try { await risky(); } catch (e) { out.push(['caught', `${e.name}: ${e.message}`]); } finally { out.push(['finally', 'always runs']); }
      return out;
    } },
  { title: 'Fetch API', tag: 'fetch · response.ok · json()', description: 'Loads public/data/classes.json from the dev server. fetch only rejects on network errors, so check response.ok.',
    fn: async () => {
      const res = await fetch('/data/classes.json');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      const missing = await fetch('/data/nope.json');
      return [['status / content-type', `${res.status} · ${res.headers.get('content-type')}`], ['classes loaded', data.map((c) => c.title).join(', ')], ['missing file', `ok=${missing.ok}`]];
    } },
];
export default sections;
