import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { IonContent, IonFooter, NavController } from '@ionic/angular';

import type { Bake } from '../../models/bake';
import type { Ingredient, Recipe } from '../../models/recipe';
import { BakeStorage } from '../../services/bake-storage';
import { RecipeStorage } from '../../services/recipe-storage';
import { formatTime, recipeTint } from '../../utils/format';
import { formatAmount, formatQuantity } from '../../utils/parse-ingredient';

const FACTORS = [0.5, 1, 1.5, 2, 3, 4];

@Component({
  selector: 'app-recipe-detail',
  templateUrl: './recipe-detail.page.html',
  styleUrls: ['./recipe-detail.page.scss'],
  imports: [IonContent, IonFooter, RouterLink],
})
export class RecipeDetailPage {
  private route = inject(ActivatedRoute);
  private nav = inject(NavController);
  private recipeStorage = inject(RecipeStorage);
  private bakeStorage = inject(BakeStorage);

  recipe = signal<Recipe | undefined>(undefined);
  factor = signal(1);
  checked = signal<Set<number>>(new Set());
  lastBake = signal<Bake | undefined>(undefined);

  readonly quantity = formatQuantity;
  readonly formatAmount = formatAmount;

  tint = computed(() => recipeTint(this.recipe()?.name ?? ''));

  scaledIngredients = computed<Ingredient[]>(() =>
    (this.recipe()?.ingredients ?? []).map((i) =>
      i.amount === undefined ? i : { ...i, amount: i.amount * this.factor() },
    ),
  );

  yieldText = computed(() => {
    const r = this.recipe();
    if (!r) return '';
    if (r.makes) return `${formatAmount(r.makes * this.factor())} ${r.makesLabel}`.trim();
    return `×${formatAmount(this.factor())} batch`;
  });

  timeText = computed(() => {
    const r = this.recipe();
    return r?.minutes ? formatTime(r.minutes) : '';
  });

  lastNote = computed(() => {
    const bake = this.lastBake();
    if (!bake?.notes?.trim()) return null;
    const date = new Date(bake.bakedAt);
    return {
      text: bake.notes.trim(),
      label: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      iso: date.toISOString().slice(0, 10),
    };
  });

  canLess = computed(() => FACTORS.indexOf(this.factor()) > 0);
  canMore = computed(() => FACTORS.indexOf(this.factor()) < FACTORS.length - 1);

  async ionViewWillEnter(): Promise<void> {
    const id = this.route.snapshot.paramMap.get('id');
    const r = id ? await this.recipeStorage.get(id) : undefined;
    if (!r) {
      this.nav.navigateBack('/tabs/recipes');
      return;
    }
    this.recipe.set(r);

    const bakes = await this.bakeStorage.getForRecipe(r.id);
    this.lastBake.set(bakes[0]);
  }

  less(): void {
    const i = FACTORS.indexOf(this.factor());
    if (i > 0) this.factor.set(FACTORS[i - 1]);
  }

  more(): void {
    const i = FACTORS.indexOf(this.factor());
    if (i < FACTORS.length - 1) this.factor.set(FACTORS[i + 1]);
  }

  isChecked(index: number): boolean {
    return this.checked().has(index);
  }

  toggle(index: number): void {
    this.checked.update((set) => {
      const next = new Set(set);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  }

  back(): void {
    this.nav.navigateBack('/tabs/recipes');
  }

  ionViewWillLeave(): void {
    (document.activeElement as HTMLElement | null)?.blur();
  }
}
