const fs = require('fs');
const vm = require('vm');
const html = fs.readFileSync(require('path').join(__dirname, '..', 'index.html'), 'utf8');
const start = html.indexOf('const EXPENSE_CATEGORIES=');
const end = html.indexOf('function normalizeItem(p)', start);
if (start < 0 || end < 0) throw new Error('Category engine not found');
const source = html.slice(start, end) + `\nthis.suggestCategory=suggestCategory; this.EXPENSE_CATEGORIES=EXPENSE_CATEGORIES;`;
const sandbox = {};
vm.runInNewContext(source, sandbox);
const cases = [
  ['RJ PONNI RICE', 'Groceries'],
  ['HERITAGE GHEE-500ml', 'Groceries'],
  ['PARACHUTE COC-300ml', 'Personal care'],
  ['ANIL VERMICELL-180g', 'Groceries'],
  ['SHORTS MENS INDIGO', 'Clothing'],
  ['COLGATE ZIGZAG', 'Personal care'],
  ['VIM LIQUID PO-900ml', 'Household'],
  ['MUGI ACTIV WASH', 'Household'],
  ['STEEL GRIPER PAKKAD', 'Household'],
  ['Swiggy restaurant order', 'Restaurants'],
  ['Petrol bunk', 'Travel'],
  ['Electricity bill', 'Utilities'],
  ['Movie ticket', 'Entertainment'],
  ['Pharmacy medicine', 'Healthcare'],
  ['Unknown product xyz', 'Other']
];
for (const [name, expected] of cases) {
  const actual = sandbox.suggestCategory(name);
  if (actual !== expected) throw new Error(`${name}: expected ${expected}, got ${actual}`);
}
if (sandbox.EXPENSE_CATEGORIES.length !== 11) throw new Error('Unexpected category list size');
console.log(`PASS: ${cases.length} category suggestion tests; ${sandbox.EXPENSE_CATEGORIES.length} supported categories.`);
