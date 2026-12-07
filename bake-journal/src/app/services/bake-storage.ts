import { Injectable } from '@angular/core';

import type { Bake } from '../models/bake';

import { db } from './db';

@Injectable({ providedIn: 'root' })
export class BakeStorage {
  async getAll(): Promise<Bake[]> {
    const all = await (await db).getAllFromIndex('bakes', 'by-date');
    return all.reverse();
  }

  async getForRecipe(recipeId: string): Promise<Bake[]> {
    const list = await (await db).getAllFromIndex('bakes', 'by-recipe', recipeId);
    return list.sort((a, b) => b.bakedAt - a.bakedAt);
  }

  async save(bake: Omit<Bake, 'id' | 'bakedAt'> & Partial<Bake>): Promise<Bake> {
    const saved: Bake = {
      ...bake,
      id: bake.id ?? crypto.randomUUID(),
      bakedAt: bake.bakedAt ?? Date.now(),
    } as Bake;
    await (await db).put('bakes', saved);
    return saved;
  }

  async delete(id: string): Promise<void> {
    await (await db).delete('bakes', id);
  }
}
