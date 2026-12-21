// Small ES module used by the "Modules" demo (named + default exports).
export const formatINR = (n) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);
export const slugify = (s) => s.toLowerCase().trim().replace(/\s+/g, '-');
export default function initials(name) { return name.split(' ').map((w) => w[0]).join('').toUpperCase(); }
