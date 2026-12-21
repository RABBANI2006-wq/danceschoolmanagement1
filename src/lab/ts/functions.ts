// Typed functions: parameters, optional params, defaults and return types.

// `discount` is optional (may be undefined); `seats` has a default value.
export function monthlyFee(base: number, seats: number = 1, discount?: number): number {
  const gross = base * seats;
  return discount ? gross - gross * discount : gross;
}

// Arrow function with an inferred parameter type and an explicit return type
export const greet = (name: string, greeting: string = 'Welcome'): string => `${greeting}, ${name}!`;

// A function type, usable as a callback signature
export type Formatter = (value: number) => string;
export const asRupees: Formatter = (value) => `₹${value.toLocaleString('en-IN')}`;

// Rest parameters are typed as arrays
export function totalOf(...amounts: number[]): number {
  return amounts.reduce((sum, a) => sum + a, 0);
}

// Return type can be a union
export function findPrice(title: string): number | undefined {
  const table: Record<string, number> = { Bollywood: 1200, 'Hip Hop': 1400, Kathak: 1300 };
  return table[title];
}

export function functionsDemo(): Array<[string, string]> {
  const kathak = findPrice('Kathak');
  const missing = findPrice('Ballet');
  return [
    ['monthlyFee(1300)', asRupees(monthlyFee(1300))],
    ['monthlyFee(1300, 2)', asRupees(monthlyFee(1300, 2))],
    ['monthlyFee(1300, 2, 0.1)', asRupees(monthlyFee(1300, 2, 0.1))],
    ['greet("Asha")', greet('Asha')],
    ['greet("Asha", "Namaste")', greet('Asha', 'Namaste')],
    ['totalOf(1200, 1400, 1300)', asRupees(totalOf(1200, 1400, 1300))],
    ['findPrice("Kathak")', kathak !== undefined ? asRupees(kathak) : 'n/a'],
    ['findPrice("Ballet")  // number | undefined', String(missing)],
  ];
}
