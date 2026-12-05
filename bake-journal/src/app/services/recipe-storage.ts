import { Injectable } from '@angular/core';
import { db } from './db';
import { Recipe } from '../models/recipe';

@Injectable({ providedIn: 'root' })
export class RecipeStorage {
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
    return saved;
  }

  async delete(id: string): Promise<void> {
    await (await db).delete('recipes', id);
  }
}