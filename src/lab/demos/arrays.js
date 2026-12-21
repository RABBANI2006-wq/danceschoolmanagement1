import { catalog } from '../../data/classes';

// `catalog` is the app's real class list (title, style, level, price...).
const t = (list) => list.map((c) => c.title).join(', ');
const sections = [
  { title: 'map()', tag: 'transform every item', description: 'Returns a new array of the same length.',
    fn: () => [['catalog.map(c => c.title)', t(catalog)], ['with 10% off', catalog.map((c) => ({ t: c.title, p: c.price * 0.9 })).map((c) => `${c.t}: ${c.p}`).join('\n')]] },
  { title: 'filter()', tag: 'keep what matches', description: 'Returns a new array with only the matching items.',
    fn: () => [['price <= 1300', t(catalog.filter((c) => c.price <= 1300))], ['style === "Street"', t(catalog.filter((c) => c.style === 'Street'))]] },
  { title: 'reduce()', tag: 'fold into one value', description: 'Accumulate totals, groups or lookups.',
    fn: () => {
      const total = catalog.reduce((sum, c) => sum + c.price, 0);
      const byStyle = catalog.reduce((acc, c) => ({ ...acc, [c.style]: [...(acc[c.style] ?? []), c.title] }), {});
      return [['total price', total], ['average', Math.round(total / catalog.length)], ['group by style', JSON.stringify(byStyle)]];
    } },
  { title: 'find() / findIndex()', tag: 'first match', description: 'Stops at the first match, returns undefined when nothing fits.',
    fn: () => [['find kathak', catalog.find((c) => c.id === 'kathak')?.time], ['find "salsa"', String(catalog.find((c) => c.id === 'salsa'))], ['findIndex hiphop', catalog.findIndex((c) => c.id === 'hiphop')]] },
  { title: 'some() / every()', tag: 'boolean checks', description: 'some: at least one matches. every: all must match.',
    fn: () => [['some(price > 1400)', catalog.some((c) => c.price > 1400)], ['every(price > 1000)', catalog.every((c) => c.price > 1000)], ['every(price > 1200)', catalog.every((c) => c.price > 1200)],
      ['chain: filter → map → reduce', catalog.filter((c) => c.price > 1200).map((c) => c.price).reduce((a, b) => a + b, 0)]] },
];
export default sections;
