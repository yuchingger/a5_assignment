import type { Ingredient, Unit } from '../models/recipe';

const UNIT_WORDS: Record<string, Unit> = {
  cup: 'cup',
  cups: 'cup',
  c: 'cup',
  tablespoon: 'tbsp',
  tablespoons: 'tbsp',
  tbsp: 'tbsp',
  tbs: 'tbsp',
  teaspoon: 'tsp',
  teaspoons: 'tsp',
  tsp: 'tsp',
  g: 'g',
  gram: 'g',
  grams: 'g',
  kg: 'kg',
  ml: 'ml',
  l: 'l',
  liter: 'l',
  liters: 'l',
  oz: 'oz',
  ounce: 'oz',
  ounces: 'oz',
  lb: 'lb',
  lbs: 'lb',
  pound: 'lb',
  pounds: 'lb',
};

const FRACTION_CHARS: Record<string, number> = {
  '½': 1 / 2,
  '⅓': 1 / 3,
  '⅔': 2 / 3,
  '¼': 1 / 4,
  '¾': 3 / 4,
  '⅛': 1 / 8,
};

const AMOUNT = /^(\d+\s+\d+\/\d+|\d+\/\d+|\d+(?:\.\d+)?\s*[½⅓⅔¼¾⅛]?|[½⅓⅔¼¾⅛])\s*/;

function toNumber(text: string): number {
  let total = 0;
  for (const part of text.trim().split(/\s+/)) {
    const glyph = part.match(/[½⅓⅔¼¾⅛]/);
    if (glyph) {
      total += FRACTION_CHARS[glyph[0]];
      const whole = part.replace(glyph[0], '');
      if (whole) total += Number(whole);
    } else if (part.includes('/')) {
      const [top, bottom] = part.split('/').map(Number);
      total += top / bottom;
    } else {
      total += Number(part);
    }
  }
  return total;
}

export function parseIngredient(line: string): Ingredient | null {
  const text = line.trim().replace(/^([-•*]|\d+[.)])\s+/, '');
  if (!text) return null;

  const match = text.match(AMOUNT);
  if (!match) return { name: text };

  const amount = toNumber(match[1]);
  let rest = text.slice(match[0].length);

  let unit: Unit | undefined;
  const firstWord = rest.split(/\s+/)[0]?.toLowerCase().replace(/\.$/, '');
  if (firstWord && UNIT_WORDS[firstWord]) {
    unit = UNIT_WORDS[firstWord];
    rest = rest.slice(rest.split(/\s+/)[0].length).trim();
  }
  rest = rest.replace(/^of\s+/i, '');

  return { amount, unit, name: rest || text };
}

export function parseIngredientList(text: string): Ingredient[] {
  return text
    .split(/\r?\n/)
    .map(parseIngredient)
    .filter((i): i is Ingredient => i !== null);
}

export function formatAmount(amount: number): string {
  const whole = Math.floor(amount);
  const fraction = amount - whole;
  for (const [glyph, value] of Object.entries(FRACTION_CHARS)) {
    if (Math.abs(fraction - value) < 0.02) return `${whole || ''}${glyph}`;
  }
  if (fraction < 0.02) return String(whole);
  return String(Math.round(amount * 100) / 100);
}

export function formatQuantity(i: Ingredient): string {
  if (i.amount === undefined) return '';
  const amount = formatAmount(i.amount);
  if (!i.unit) return amount;
  const plural = i.amount > 1 && i.unit === 'cup' ? 'cups' : i.unit;
  return `${amount} ${plural}`;
}
