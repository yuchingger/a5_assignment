import { Component, Input } from '@angular/core';

import type { Bake } from '../../models/bake';
import { recipeTint } from '../../utils/format';

@Component({
  selector: 'app-bake-entry',
  templateUrl: './bake-entry.component.html',
  styleUrls: ['./bake-entry.component.scss'],
})
export class BakeEntryComponent {
  @Input({ required: true }) bake!: Bake;
  @Input({ required: true }) recipeName!: string;
  @Input() attempt = 1;

  readonly stars = [1, 2, 3, 4, 5];

  get date(): Date {
    return new Date(this.bake.bakedAt);
  }

  get day(): string {
    return String(this.date.getDate()).padStart(2, '0');
  }

  get weekday(): string {
    return this.date.toLocaleDateString(undefined, { weekday: 'short' });
  }

  get isoDate(): string {
    return this.date.toISOString().slice(0, 10);
  }

  get attemptLabel(): string {
    return `${ordinal(this.attempt)} bake`;
  }

  get tint(): string {
    return recipeTint(this.recipeName);
  }

  get photoAlt(): string {
    return `Photo of ${this.recipeName}`;
  }
}

function ordinal(n: number): string {
  const lastTwo = n % 100;
  if (lastTwo >= 11 && lastTwo <= 13) return `${n}th`;
  return n + (['th', 'st', 'nd', 'rd'][n % 10] ?? 'th');
}
