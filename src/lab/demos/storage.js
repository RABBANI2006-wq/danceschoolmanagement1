const sections = [
  { title: 'localStorage', tag: 'persists after closing the tab', description: 'Strings only, same origin, about 5 MB. Reload the page and the count survives.',
    fn: () => {
      const visits = Number(localStorage.getItem('lab:visits') ?? 0) + 1;
      localStorage.setItem('lab:visits', visits);
      return [['lab:visits', visits], ['keys starting lab:', Object.keys(localStorage).filter((k) => k.startsWith('lab:')).join(', ')]];
    } },
  { title: 'sessionStorage', tag: 'cleared when the tab closes', description: 'Same API, but scoped to one tab.',
    fn: () => {
      const runs = Number(sessionStorage.getItem('lab:runs') ?? 0) + 1;
      sessionStorage.setItem('lab:runs', runs);
      sessionStorage.setItem('lab:draft', 'Booking draft');
      const draft = sessionStorage.getItem('lab:draft');
      sessionStorage.removeItem('lab:draft');
      return [['runs this tab', runs], ['draft read then removed', `${draft} → ${sessionStorage.getItem('lab:draft')}`]];
    } },
  { title: 'JSON.stringify()', tag: 'object → string', description: 'Needed because storage only holds strings. Replacer and spacing are optional.',
    fn: () => {
      const booking = { id: 7, name: 'Meera', at: new Date('2026-12-20T10:00:00Z'), secret: 'x', skip: undefined, fn() {} };
      const json = JSON.stringify(booking, (k, v) => (k === 'secret' ? undefined : v));
      localStorage.setItem('lab:booking', json);
      return [['compact', json], ['pretty (2 spaces)', JSON.stringify({ id: 7, tags: ['a', 'b'] }, null, 2)]];
    } },
  { title: 'JSON.parse()', tag: 'string → object · reviver · safe parsing', description: 'Invalid JSON throws, so wrap untrusted input in try/catch.',
    fn: () => {
      const stored = JSON.parse(localStorage.getItem('lab:booking') ?? '{}', (k, v) => (k === 'at' ? new Date(v) : v));
      const safe = (s, fallback) => { try { return JSON.parse(s); } catch { return fallback; } };
      return [['revived date', `${stored.at instanceof Date} · ${stored.at?.getUTCFullYear?.()}`], ['safe("{bad json", [])', JSON.stringify(safe('{bad json', []))], ['deep clone', JSON.stringify(JSON.parse(JSON.stringify({ a: [1, { b: 2 }] })))]];
    } },
];
export default sections;
