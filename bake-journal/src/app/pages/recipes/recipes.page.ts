import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent } from '@ionic/angular';
import { PageHeaderComponent } from '../../components/page-header/page-header.component';
import { RecipeStorage } from '../../services/recipe-storage';

@Component({
  selector: 'app-recipes',
  templateUrl: './recipes.page.html',
  styleUrls: ['./recipes.page.scss'],
  imports: [IonContent, PageHeaderComponent, CommonModule, FormsModule],
})
export class RecipesPage implements OnInit {
  constructor(private recipeStorage: RecipeStorage) {}

  async ngOnInit() {
    const recipes = await this.recipeStorage.getAll();
    if (recipes.length === 0) {
      await this.recipeStorage.save({
        name: 'Chocolate Chip Cookies',
        category: 'Cookies',
        makes: 24,
        makesLabel: 'cookies',
        minutes: 25,
        ingredients: [
          { amount: 2.25, unit: 'cup', name: 'all-purpose flour' },
          { amount: 1, unit: 'cup', name: 'butter, softened' },
          { amount: 2, unit: 'piece', name: 'eggs' },
        ],
        steps: ['Cream butter and sugar.', 'Add eggs, then flour.', 'Bake at 375°F for 10 min.'],
      });
    }
    console.log('Saved recipes:', await this.recipeStorage.getAll());
  }
}