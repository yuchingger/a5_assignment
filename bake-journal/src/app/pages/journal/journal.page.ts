import { Component, signal, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonContent } from '@ionic/angular';

import { BakeEntryComponent } from '../../components/bake-entry/bake-entry.component';
import { PageHeaderComponent } from '../../components/page-header/page-header.component';
import type { Bake } from '../../models/bake';
import { BakeStorage } from '../../services/bake-storage';
import { RecipeStorage } from '../../services/recipe-storage';

interface JournalEntry {
  bake: Bake;
  recipeName: string;
  attempt: number;
}

interface MonthGroup {
  label: string;
  entries: JournalEntry[];
}

@Component({
  selector: 'app-journal',
  templateUrl: './journal.page.html',
  styleUrls: ['./journal.page.scss'],
  imports: [IonContent, PageHeaderComponent, BakeEntryComponent, RouterLink],
})
export class JournalPage {
  private bakeStorage = inject(BakeStorage);
  private recipeStorage = inject(RecipeStorage);

  groups = signal<MonthGroup[]>([]);
  loaded = signal(false);

  async ionViewWillEnter(): Promise<void> {
    const [bakes, recipes] = await Promise.all([this.bakeStorage.getAll(), this.recipeStorage.getAll()]);
    const names = new Map(recipes.map((r) => [r.id, r.name]));

    const countSoFar = new Map<string, number>();
    const attemptOf = new Map<string, number>();
    for (const b of [...bakes].reverse()) {
      const n = (countSoFar.get(b.recipeId) ?? 0) + 1;
      countSoFar.set(b.recipeId, n);
      attemptOf.set(b.id, n);
    }

    const groups: MonthGroup[] = [];
    for (const b of bakes) {
      const label = new Date(b.bakedAt).toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
      let group = groups[groups.length - 1];
      if (!group || group.label !== label) {
        group = { label, entries: [] };
        groups.push(group);
      }
      group.entries.push({
        bake: b,
        recipeName: names.get(b.recipeId) ?? 'Deleted recipe',
        attempt: attemptOf.get(b.id) ?? 1,
      });
    }

    this.groups.set(groups);
    this.loaded.set(true);
  }
}
