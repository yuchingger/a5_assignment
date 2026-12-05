import { Component, Input } from '@angular/core';
import { Recipe } from '../../models/recipe';

const CATEGORY_TINTS: Record<string, string> = {
  'Cookies': '#F6E3A1',
  'Cakes': '#F2C7D0',
  'Bread': '#EBD3B5',
  'Pies & tarts': '#F5C9A6',
  'Other': '#E3D5C8',
};

@Component({
  selector: 'app-recipe-row',
  templateUrl: './recipe-row.component.html',
  styleUrls: ['./recipe-row.component.scss'],
})
export class RecipeRowComponent {
  @Input({ required: true }) recipe!: Recipe;

  get tint(): string {
    return CATEGORY_TINTS[this.recipe.category] ?? '#E3D5C8';
  }

  get details(): string {
    const r = this.recipe;
    return `${r.category} · ${r.makes} ${r.makesLabel} · ${formatTime(r.minutes)}`;
  }
}

function formatTime(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return rest ? `${hours} hr ${rest} min` : `${hours} hr`;
}