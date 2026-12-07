import { Component, Input } from '@angular/core';

import type { Recipe } from '../../models/recipe';
import { recipeTint, formatTime } from '../../utils/format';

@Component({
  selector: 'app-recipe-row',
  templateUrl: './recipe-row.component.html',
  styleUrls: ['./recipe-row.component.scss'],
})
export class RecipeRowComponent {
  @Input({ required: true }) recipe!: Recipe;

  get tint(): string {
    return recipeTint(this.recipe.name);
  }

  get details(): string {
    const r = this.recipe;
    const parts: string[] = [];
    if (r.makes) parts.push(`${r.makes} ${r.makesLabel}`.trim());
    if (r.minutes) parts.push(formatTime(r.minutes));
    return parts.join(' · ');
  }
}
