import type { DBSchema } from 'idb';
import { openDB } from 'idb';

import type { Bake } from '../models/bake';
import type { Recipe } from '../models/recipe';

interface BakeJournalDB extends DBSchema {
  recipes: {
    key: string;
    value: Recipe;
    indexes: { 'by-updated': number };
  };
  bakes: {
    key: string;
    value: Bake;
    indexes: { 'by-recipe': string; 'by-date': number };
  };
}

export const db = openDB<BakeJournalDB>('bake-journal', 1, {
  upgrade(database) {
    const recipes = database.createObjectStore('recipes', { keyPath: 'id' });
    recipes.createIndex('by-updated', 'updatedAt');

    const bakes = database.createObjectStore('bakes', { keyPath: 'id' });
    bakes.createIndex('by-recipe', 'recipeId');
    bakes.createIndex('by-date', 'bakedAt');
  },
});
