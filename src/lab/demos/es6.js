const sections = [
  { title: 'Destructuring', tag: 'arrays · objects · defaults · rename', description: 'Unpack values straight into variables.',
    fn: () => {
      const cls = { title: 'Kathak', price: 1300, time: 'Sat, 10 AM' };
      const { title, price: fee, level = 'All levels' } = cls;
      const [first, , third = 'n/a'] = ['Mon', 'Tue'];
      return [['{ title, price: fee, level = default }', `${title}, ${fee}, ${level}`], ['[first, , third = "n/a"]', `${first}, ${third}`]];
    } },
  { title: 'Spread & rest', tag: '...', description: 'Spread expands; rest collects. Both copy without mutating.',
    fn: () => {
      const base = { title: 'Hip Hop', price: 1400 };
      const sale = { ...base, price: 1100, badge: 'Sale' };
      const sum = (...nums) => nums.reduce((a, b) => a + b, 0);
      const [head, ...tail] = [10, 20, 30];
      return [['{ ...base, price: 1100 }', JSON.stringify(sale)], ['original untouched', JSON.stringify(base)], ['sum(...[1,2,3])', sum(...[1, 2, 3])], ['[head, ...tail]', `${head} | ${tail}`]];
    } },
  { title: 'Template literals', tag: 'interpolation · multi-line · tagged', description: 'Backticks allow expressions and line breaks. A tag function can post-process them.',
    fn: () => {
      const name = 'Meera', seats = 3;
      const shout = (strings, ...vals) => strings.reduce((out, s, i) => `${out}${s}${vals[i] !== undefined ? `[${vals[i]}]` : ''}`, '');
      // The first label shows the template syntax as plain text on purpose.
      // eslint-disable-next-line no-template-curly-in-string
      return [['`Hi ${name}, ${seats * 2} seats`', `Hi ${name}, ${seats * 2} seats`], ['multi-line', `line one\nline two`], ['tagged template', shout`Booked ${name} x ${seats}`]];
    } },
  { title: 'Optional chaining & nullish coalescing', tag: '?. · ??', description: 'Read deep properties safely; ?? only falls back on null or undefined (unlike ||).',
    fn: () => {
      const student = { name: 'Arun', plan: null, address: { city: 'Bengaluru' }, credits: 0 };
      return [['student.address?.city', student.address?.city], ['student.contact?.phone', String(student.contact?.phone)], ['student.greet?.()', String(student.greet?.())],
        ['credits || 10', student.credits || 10], ['credits ?? 10', student.credits ?? 10], ['plan ?? "Starter"', student.plan ?? 'Starter']];
    } },
  { title: 'Modules: import / export', tag: 'named · default · dynamic import', description: 'src/utils/format.js exports named and default values. Dynamic import() loads it on demand.',
    fn: async () => {
      const { formatINR, slugify, default: initials } = await import('../../utils/format');
      return [['formatINR(1300)', formatINR(1300)], ['slugify("Hip Hop Basics")', slugify('Hip Hop Basics')], ['default initials("Meera Patel")', initials('Meera Patel')]];
    } },
];
export default sections;
