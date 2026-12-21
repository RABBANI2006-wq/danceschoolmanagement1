// TypeScript basics: annotations, primitives, arrays, tuples, enums and the special types.

// Primitive types with explicit annotations
export const studioName: string = 'Dance School';
export const capacity: number = 24;
export const isOpen: boolean = true;

// Arrays and tuples
export const levels: string[] = ['Beginner', 'Intermediate', 'Advanced'];
export const prices: Array<number> = [1200, 1400, 1300];
export const lesson: [title: string, minutes: number, recorded: boolean] = ['Kathak', 60, true];

// Enums: numeric (auto-incremented) and string-valued
export enum Weekday { Mon = 1, Tue, Wed, Thu, Fri, Sat, Sun }
export enum DanceStyle { Bollywood = 'BOLLYWOOD', HipHop = 'HIP_HOP', Kathak = 'KATHAK' }

// any = opt out of type checking (avoid). unknown = must be narrowed before use (prefer).
export function describeValue(input: unknown): string {
  if (typeof input === 'string') return `string of length ${input.length}`;
  if (typeof input === 'number') return `number ${input.toFixed(1)}`;
  if (Array.isArray(input)) return `array with ${input.length} items`;
  return 'something else';
}

// void = returns nothing
export function logLesson(message: string): void {
  // eslint-disable-next-line no-console
  console.debug(`[lesson] ${message}`);
}

// never = function that never returns (always throws)
export function fail(message: string): never {
  throw new Error(message);
}

export function basicsDemo(): Array<[string, string]> {
  const loose: any = 'anything goes';
  logLesson(`Previewing ${lesson[0]}`);
  let caught = '';
  try {
    fail('boom');
  } catch (e) {
    caught = (e as Error).message;
  }
  return [
    ['studioName: string', studioName],
    ['capacity: number', String(capacity)],
    ['levels: string[]', levels.join(' | ')],
    ['lesson: [string, number, boolean]', JSON.stringify(lesson)],
    ['Weekday.Sat (numeric enum)', `${Weekday.Sat}  → reverse lookup: ${Weekday[6]}`],
    ['DanceStyle.HipHop (string enum)', DanceStyle.HipHop],
    ['any', `${loose} (no checking!)`],
    ['unknown → describeValue(42)', describeValue(42)],
    ['unknown → describeValue("kathak")', describeValue('kathak')],
    ['never → fail("boom")', `threw: ${caught}`],
  ];
}
