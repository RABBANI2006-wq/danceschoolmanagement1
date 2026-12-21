const sections = [
  { title: 'Classes & objects', tag: 'class · new · methods · static', description: 'A class is a blueprint; each `new` makes an independent object.',
    fn: () => {
      class DanceClass {
        static count = 0;
        constructor(title, price) { this.title = title; this.price = price; DanceClass.count++; }
        describe() { return `${this.title} costs ${this.price}`; }
      }
      const a = new DanceClass('Kathak', 1300), b = new DanceClass('Hip Hop', 1400);
      return [['a.describe()', a.describe()], ['b instanceof DanceClass', b instanceof DanceClass], ['static count', DanceClass.count]];
    } },
  { title: 'Constructors', tag: 'defaults · validation', description: 'The constructor sets up each instance and can reject bad input.',
    fn: () => {
      class Student {
        constructor(name, level = 'Beginner') {
          if (!name) throw new Error('name is required');
          Object.assign(this, { name, level, joined: 2026 });
        }
      }
      let err = '';
      try { new Student(''); } catch (e) { err = e.message; }
      return [['new Student("Arun")', JSON.stringify(new Student('Arun'))], ['new Student("")', `throws: ${err}`]];
    } },
  { title: 'Inheritance', tag: 'extends · super · override', description: 'Subclasses reuse and specialise a parent class.',
    fn: () => {
      class Person { constructor(name) { this.name = name; } role() { return 'member'; } intro() { return `${this.name} (${this.role()})`; } }
      class Instructor extends Person {
        constructor(name, style) { super(name); this.style = style; }
        role() { return `${this.style} instructor`; }
      }
      const i = new Instructor('Priya', 'Kathak');
      return [['intro() uses overridden role()', i.intro()], ['instanceof Person', i instanceof Person], ['prototype chain', Object.getPrototypeOf(Instructor.prototype) === Person.prototype]];
    } },
  { title: 'Encapsulation', tag: '#private · getters · setters', description: 'Hide internal state; expose a controlled API.',
    fn: () => {
      class Wallet {
        #balance = 0;
        get balance() { return this.#balance; }
        deposit(n) { if (n <= 0) throw new RangeError('Deposit must be positive'); this.#balance += n; return this; }
      }
      const w = new Wallet().deposit(500).deposit(250);
      let err = '';
      try { w.deposit(-1); } catch (e) { err = `${e.name}: ${e.message}`; }
      return [['w.balance (getter)', w.balance], ['w.#balance', 'SyntaxError outside the class (truly private)'], ['w.balance = 9 ignored', (() => { try { w.balance = 9; } catch { /* strict mode */ } return w.balance; })()], ['bad deposit', err]];
    } },
];
export default sections;
