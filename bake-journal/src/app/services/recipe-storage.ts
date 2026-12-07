import { Injectable, signal } from '@angular/core';

import type { Recipe } from '../models/recipe';

import { db } from './db';

@Injectable({ providedIn: 'root' })
export class RecipeStorage {
  readonly version = signal(0);
  async getAll(): Promise<Recipe[]> {
    const all = await (await db).getAllFromIndex('recipes', 'by-updated');
    return all.reverse();
  }

  async get(id: string): Promise<Recipe | undefined> {
    return (await db).get('recipes', id);
  }

  async save(recipe: Omit<Recipe, 'id' | 'createdAt' | 'updatedAt'> & Partial<Recipe>): Promise<Recipe> {
    const now = Date.now();
    const saved: Recipe = {
      ...recipe,
      id: recipe.id ?? crypto.randomUUID(),
      createdAt: recipe.createdAt ?? now,
      updatedAt: now,
    } as Recipe;
    await (await db).put('recipes', saved);
    this.version.update((v) => v + 1);
    return saved;
  }

  async delete(id: string): Promise<void> {
    await (await db).delete('recipes', id);
    this.version.update((v) => v + 1);
  }
}
