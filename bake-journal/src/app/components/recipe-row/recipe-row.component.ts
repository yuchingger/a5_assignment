import { Component, Input } from '@angular/core';
import { Recipe } from '../../models/recipe';

const TINTS = ['#F6E3A1', '#F2C7D0', '#EBD3B5', '#C9DCBC', '#F5C9A6', '#D6DDF2'];

@Component({
  selector: 'app-recipe-row',
  templateUrl: './recipe-row.component.html',
  styleUrls: ['./recipe-row.component.scss'],
})
export class RecipeRowComponent {
  @Input({ required: true }) recipe!: Recipe;

  get tint(): string {
    let hash = 0;
    for (const ch of this.recipe.name) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
    return TINTS[hash % TINTS.length];
  }

  get details(): string {
    const r = this.recipe;
    const parts: string[] = [];
    if (r.makes) parts.push(`${r.makes} ${r.makesLabel}`.trim());
    if (r.minutes) parts.push(formatTime(r.minutes));
    return parts.join(' · ');
  }
}

function formatTime(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return rest ? `${hours} hr ${rest} min` : `${hours} hr`;
}