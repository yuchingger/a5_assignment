import { Component, effect, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonContent } from '@ionic/angular';
import { PageHeaderComponent } from '../../components/page-header/page-header.component';
import { RecipeRowComponent } from '../../components/recipe-row/recipe-row.component';
import { RecipeStorage } from '../../services/recipe-storage';
import { Recipe } from '../../models/recipe';

@Component({
  selector: 'app-recipes',
  templateUrl: './recipes.page.html',
  styleUrls: ['./recipes.page.scss'],
  imports: [IonContent, PageHeaderComponent, RecipeRowComponent, RouterLink],
})
export class RecipesPage {
  recipes = signal<Recipe[]>([]);
  loaded = signal(false);

  constructor(private recipeStorage: RecipeStorage) {
    effect(() => {
      this.recipeStorage.version();
      void this.load();
    });
  }

  ionViewWillEnter() {
    void this.load();
  }

  private async load() {
    this.recipes.set(await this.recipeStorage.getAll());
    this.loaded.set(true);
  }
}