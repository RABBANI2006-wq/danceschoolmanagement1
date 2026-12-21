const sections = [
  { title: 'Arrow functions', tag: 'syntax · lexical this', description: 'Shorter syntax, and `this` comes from the surrounding scope.',
    fn: () => {
      const double = (n) => n * 2;
      const timer = { label: 'Class', start() { return [1].map(() => this.label)[0]; }, startOld() { return [1].map(function () { return this?.label; })[0]; } };
      return [['(n) => n * 2  →  double(21)', double(21)], ['arrow keeps this', timer.start()], ['function() loses this', String(timer.startOld())]];
    } },
  { title: 'Callback functions', tag: 'pass a function as an argument', description: 'A callback is run later, by someone else.',
    fn: () => {
      const log = [];
      const enroll = (name, onDone) => { log.push(`enrolling ${name}`); onDone(`${name} enrolled`); };
      enroll('Meera', (msg) => log.push(msg));
      return [['order of events', log.join('\n')]];
    } },
  { title: 'Higher-order functions', tag: 'take or return functions', description: 'Build specialised functions from general ones.',
    fn: () => {
      const withTax = (rate) => (price) => Math.round(price * (1 + rate));
      const gst18 = withTax(0.18);
      const compose = (...fns) => (x) => fns.reduceRight((acc, f) => f(acc), x);
      const pipeline = compose((x) => `₹${x}`, gst18);
      return [['withTax(0.18)(1000)', gst18(1000)], ['compose(format, gst18)(1000)', pipeline(1000)]];
    } },
  { title: 'Closures', tag: 'private state', description: 'An inner function remembers the variables of the scope it was created in.',
    fn: () => {
      const makeCounter = () => { let count = 0; return { inc: () => ++count, value: () => count }; };
      const a = makeCounter(), b = makeCounter();
      a.inc(); a.inc(); b.inc();
      const once = (f) => { let done = false, r; return (...args) => (done ? r : ((done = true), (r = f(...args)))); };
      const init = once(() => Math.random().toFixed(4));
      return [['counter a / b', `${a.value()} / ${b.value()}`], ['once(): both calls equal', `${init()} = ${init()}`]];
    } },
  { title: 'call, apply, bind', tag: 'explicit this', description: 'Choose what `this` is. call/apply invoke now; bind returns a new function.',
    fn: () => {
      function intro(greeting, punct) { return `${greeting}, I teach ${this.style}${punct}`; }
      const teacher = { style: 'Kathak' };
      const bound = intro.bind({ style: 'Hip Hop' }, 'Hey');
      return [['intro.call(teacher, "Hi", "!")', intro.call(teacher, 'Hi', '!')], ['intro.apply(teacher, ["Hello", "."])', intro.apply(teacher, ['Hello', '.'])], ['bound("?")', bound('?')]];
    } },
];
export default sections;
