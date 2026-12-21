// Advanced types: union, intersection, type aliases and literal types.

// Literal types + alias: only these exact strings are allowed
export type Level = 'beginner' | 'intermediate' | 'advanced';
export type Status = 'active' | 'paused' | 'cancelled';

// Union type: a value can be one of several types
export type StudentId = number | string;

// Intersection type: combine shapes into one
type Person = { name: string; email: string };
type Membership = { plan: 'Starter' | 'Popular' | 'Pro'; since: number };
export type Member = Person & Membership;

// Discriminated union: the `kind` field tells TypeScript which shape it is
export type Payment =
  | { kind: 'card'; last4: string }
  | { kind: 'upi'; handle: string }
  | { kind: 'cash' };

function assertNever(x: never): never {
  throw new Error(`Unhandled case: ${JSON.stringify(x)}`);
}

export function describePayment(p: Payment): string {
  switch (p.kind) {
    case 'card': return `Card ending ${p.last4}`;
    case 'upi': return `UPI ${p.handle}`;
    case 'cash': return 'Cash at the desk';
    default: return assertNever(p); // compile error if a new kind is added but not handled
  }
}

export function normalizeId(id: StudentId): string {
  return typeof id === 'number' ? `STU-${String(id).padStart(4, '0')}` : id.toUpperCase();
}

export function levelBadge(level: Level): string {
  const icons: Record<Level, string> = { beginner: '🌱', intermediate: '🔥', advanced: '⭐' };
  return `${icons[level]} ${level}`;
}

export function advancedDemo(): Array<[string, string]> {
  const member: Member = { name: 'Meera P.', email: 'meera@example.com', plan: 'Popular', since: 2024 };
  // levelBadge('expert');   // ❌ Error: '"expert"' is not assignable to type 'Level'
  return [
    ['normalizeId(42)  // number | string', normalizeId(42)],
    ['normalizeId("stu-7")', normalizeId('stu-7')],
    ['levelBadge("advanced")  // literal type', levelBadge('advanced')],
    ['Member = Person & Membership', `${member.name}, ${member.plan} plan since ${member.since}`],
    ['describePayment({kind:"upi"})', describePayment({ kind: 'upi', handle: 'meera@upi' })],
    ['describePayment({kind:"card"})', describePayment({ kind: 'card', last4: '4417' })],
    ['describePayment({kind:"cash"})', describePayment({ kind: 'cash' })],
  ];
}
