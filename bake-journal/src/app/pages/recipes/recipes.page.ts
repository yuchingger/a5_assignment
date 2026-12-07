import { Component, effect, signal, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonContent } from '@ionic/angular';

import { PageHeaderComponent } from '../../components/page-header/page-header.component';
import { RecipeRowComponent } from '../../components/recipe-row/recipe-row.component';
import type { Recipe } from '../../models/recipe';
import { RecipeStorage } from '../../services/recipe-storage';

@Component({
  selector: 'app-recipes',
  templateUrl: './recipes.page.html',
  styleUrls: ['./recipes.page.scss'],
  imports: [IonContent, PageHeaderComponent, RecipeRowComponent, RouterLink],
})
export class RecipesPage {
  private recipeStorage = inject(RecipeStorage);

  recipes = signal<Recipe[]>([]);
  loaded = signal(false);

  constructor() {
    effect(() => {
      this.recipeStorage.version();
      void this.load();
    });
  }

  ionViewWillEnter(): void {
    void this.load();
  }

  private async load(): Promise<void> {
    this.recipes.set(await this.recipeStorage.getAll());
    this.loaded.set(true);
  }
}
