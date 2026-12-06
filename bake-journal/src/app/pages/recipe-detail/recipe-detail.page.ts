import { Component, computed, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { NavController, IonContent, IonFooter } from '@ionic/angular';
import { RecipeStorage } from '../../services/recipe-storage';
import { Recipe, Ingredient } from '../../models/recipe';
import { formatAmount, formatQuantity } from '../../utils/parse-ingredient';
import { formatTime, recipeTint } from '../../utils/format';

const FACTORS = [0.5, 1, 1.5, 2, 3, 4];

@Component({
  selector: 'app-recipe-detail',
  templateUrl: './recipe-detail.page.html',
  styleUrls: ['./recipe-detail.page.scss'],
  imports: [IonContent, IonFooter, RouterLink],
})

export class RecipeDetailPage {
  recipe = signal<Recipe | undefined>(undefined);
  factor = signal(1);
  checked = signal<Set<number>>(new Set());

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

  canLess = computed(() => FACTORS.indexOf(this.factor()) > 0);
  canMore = computed(() => FACTORS.indexOf(this.factor()) < FACTORS.length - 1);

  constructor(
    private route: ActivatedRoute,
    private nav: NavController,
    private recipeStorage: RecipeStorage,
  ) {}

  async ionViewWillEnter() {
    const id = this.route.snapshot.paramMap.get('id');
    const r = id ? await this.recipeStorage.get(id) : undefined;
    if (!r) {
      this.nav.navigateBack('/tabs/recipes');
      return;
    }
    this.recipe.set(r);
  }

  less() {
    const i = FACTORS.indexOf(this.factor());
    if (i > 0) this.factor.set(FACTORS[i - 1]);
  }

  more() {
    const i = FACTORS.indexOf(this.factor());
    if (i < FACTORS.length - 1) this.factor.set(FACTORS[i + 1]);
  }

  isChecked(index: number): boolean {
    return this.checked().has(index);
  }

  toggle(index: number) {
    this.checked.update((set) => {
      const next = new Set(set);
      next.has(index) ? next.delete(index) : next.add(index);
      return next;
    });
  }

  back() {
    this.nav.navigateBack('/tabs/recipes');
  }

  ionViewWillLeave() {
    (document.activeElement as HTMLElement | null)?.blur();
  }
}