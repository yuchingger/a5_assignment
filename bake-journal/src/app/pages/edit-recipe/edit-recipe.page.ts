import type { OnInit } from '@angular/core';
import { Component, computed, signal, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Clipboard } from '@capacitor/clipboard';
import {
  NavController,
  ToastController,
  IonContent,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonButton,
  IonFooter,
} from '@ionic/angular';

import type { Bake } from '../../models/bake';
import type { Recipe, Ingredient } from '../../models/recipe';
import { BakeStorage } from '../../services/bake-storage';
import { PhotoService } from '../../services/photo';
import { RecipeStorage } from '../../services/recipe-storage';
import { parseIngredientList, formatQuantity } from '../../utils/parse-ingredient';

@Component({
  selector: 'app-edit-recipe',
  templateUrl: './edit-recipe.page.html',
  styleUrls: ['./edit-recipe.page.scss'],
  imports: [IonContent, IonHeader, IonToolbar, IonTitle, IonButtons, IonButton, IonFooter, FormsModule],
})
export class EditRecipePage implements OnInit {
  private route = inject(ActivatedRoute);
  private nav = inject(NavController);
  private recipeStorage = inject(RecipeStorage);
  private bakeStorage = inject(BakeStorage);
  private photos = inject(PhotoService);
  private toasts = inject(ToastController);

  private existing?: Recipe;
  isEditing = signal(false);

  // Form fields
  coverPhoto = signal<string | undefined>(undefined);
  name = signal('');
  makes = signal<number | null>(null);
  makesLabel = signal('');
  hours = signal<number | null>(null);
  minutes = signal<number | null>(null);
  ingredients = signal<Ingredient[]>([]);
  newIngredient = signal('');
  stepsText = signal('');

  // Feedback
  submitted = signal(false);
  clipboardError = signal('');
  stepCount = computed(() => toSteps(this.stepsText()).length);
  nameMissing = computed(() => this.submitted() && !this.name().trim());
  ingredientsMissing = computed(() => this.submitted() && this.ingredients().length === 0);

  readonly quantity = formatQuantity;

  async ngOnInit(): Promise<void> {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) return;
    const r = await this.recipeStorage.get(id);
    if (!r) return;

    this.existing = r;
    this.isEditing.set(true);
    this.coverPhoto.set(r.coverPhoto);
    this.name.set(r.name);
    this.makes.set(r.makes || null);
    this.makesLabel.set(r.makesLabel);
    this.hours.set(Math.floor(r.minutes / 60) || null);
    this.minutes.set(r.minutes % 60 || null);
    this.ingredients.set(r.ingredients);
    this.stepsText.set(r.steps.join('\n'));
  }

  // Photo
  async addPhoto(from: 'camera' | 'album'): Promise<void> {
    const photo = await this.photos.pick(from);
    if (photo) this.coverPhoto.set(photo);
  }

  removePhoto(): void {
    this.coverPhoto.set(undefined);
  }

  // Ingredients
  addIngredients(text: string): void {
    const parsed = parseIngredientList(text);
    if (parsed.length) this.ingredients.update((list) => [...list, ...parsed]);
  }

  addTyped(): void {
    this.addIngredients(this.newIngredient());
    this.newIngredient.set('');
  }

  onIngredientPaste(event: ClipboardEvent): void {
    const text = event.clipboardData?.getData('text') ?? '';
    if (text.includes('\n')) {
      event.preventDefault();
      this.addIngredients(text);
    }
  }

  removeIngredient(index: number): void {
    this.ingredients.update((list) => list.filter((_, i) => i !== index));
  }

  async pasteIngredients(): Promise<void> {
    const text = await this.readClipboard();
    if (text) this.addIngredients(text);
  }

  // Steps

  async pasteSteps(): Promise<void> {
    const text = await this.readClipboard();
    if (!text) return;
    this.stepsText.update((current) => (current.trim() ? current.trimEnd() + '\n' : '') + text.trim());
  }

  private async readClipboard(): Promise<string> {
    this.clipboardError.set('');
    try {
      const { value } = await Clipboard.read();
      return value ?? '';
    } catch {
      this.clipboardError.set("Couldn't read the clipboard. Try pasting into the box instead.");
      return '';
    }
  }

  // Save / cancel
  async save(): Promise<void> {
    this.submitted.set(true);
    if (!this.name().trim() || this.ingredients().length === 0) return;

    const hours = Math.max(0, Number(this.hours()) || 0);
    const mins = Math.max(0, Number(this.minutes()) || 0);

    await this.recipeStorage.save({
      ...(this.existing ?? {}),
      name: this.name().trim(),
      makes: Math.max(0, Number(this.makes()) || 0),
      makesLabel: this.makesLabel().trim(),
      minutes: hours * 60 + mins,
      ingredients: this.ingredients(),
      steps: toSteps(this.stepsText()),
      coverPhoto: this.coverPhoto(),
    });
    this.goBack();
  }

  cancel(): void {
    this.goBack();
  }

  // undo
  async deleteRecipe(): Promise<void> {
    if (!this.existing) return;
    const recipe = this.existing;

    const bakes = await this.bakeStorage.getForRecipe(recipe.id);
    await this.recipeStorage.delete(recipe.id);
    await Promise.all(bakes.map((b) => this.bakeStorage.delete(b.id)));

    this.nav.navigateRoot('/tabs/recipes');

    const toast = await this.toasts.create({
      message: `Deleted “${recipe.name}”`,
      duration: 6000,
      position: 'bottom',
      buttons: [
        {
          text: 'Undo',
          role: 'cancel',
          handler: () => {
            void this.restore(recipe, bakes);
          },
        },
      ],
    });
    await toast.present();
  }

  private async restore(recipe: Recipe, bakes: Bake[]): Promise<void> {
    await this.recipeStorage.save(recipe);
    await Promise.all(bakes.map((b) => this.bakeStorage.save(b)));
  }

  private goBack(): void {
    this.nav.navigateBack(this.existing ? `/recipes/${this.existing.id}` : '/tabs/recipes');
  }
}

function toSteps(text: string): string[] {
  return text
    .split(/\r?\n/)
    .map((s) => s.replace(/^(\d+[.)]|[-•*])\s*/, '').trim())
    .filter(Boolean);
}
