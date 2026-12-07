import { Component, computed, signal, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { NavController, IonContent, IonFooter } from '@ionic/angular';

import type { Recipe } from '../../models/recipe';
import { BakeStorage } from '../../services/bake-storage';
import { PhotoService } from '../../services/photo';
import { RecipeStorage } from '../../services/recipe-storage';

@Component({
  selector: 'app-log-bake',
  templateUrl: './log-bake.page.html',
  styleUrls: ['./log-bake.page.scss'],
  imports: [IonContent, IonFooter, FormsModule],
})
export class LogBakePage {
  private route = inject(ActivatedRoute);
  private nav = inject(NavController);
  private recipeStorage = inject(RecipeStorage);
  private bakeStorage = inject(BakeStorage);
  private photos = inject(PhotoService);

  readonly stars = [1, 2, 3, 4, 5];

  recipes = signal<Recipe[]>([]);
  loaded = signal(false);

  // Form fields
  photo = signal<string | undefined>(undefined);
  recipeId = signal('');
  rating = signal(0);
  notes = signal('');

  // Feedback
  submitted = signal(false);
  recipeMissing = computed(() => this.submitted() && !this.recipeId());
  ratingMissing = computed(() => this.submitted() && this.rating() === 0);

  async ionViewWillEnter(): Promise<void> {
    this.recipes.set(await this.recipeStorage.getAll());
    // Opened from a recipe's "Log this bake"? Pre-select it.
    const fromRecipe = this.route.snapshot.queryParamMap.get('recipe');
    if (fromRecipe) this.recipeId.set(fromRecipe);
    this.loaded.set(true);
  }

  async addPhoto(from: 'camera' | 'album'): Promise<void> {
    const photo = await this.photos.pick(from);
    if (photo) this.photo.set(photo);
  }

  async save(): Promise<void> {
    this.submitted.set(true);
    if (!this.recipeId() || this.rating() === 0) return;

    await this.bakeStorage.save({
      recipeId: this.recipeId(),
      photo: this.photo(),
      rating: this.rating(),
      notes: this.notes().trim(),
    });
    this.nav.navigateBack('/tabs/journal');
  }

  close(): void {
    this.nav.back();
  }
}
