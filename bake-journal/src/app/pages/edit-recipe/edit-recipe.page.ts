import { Component, OnInit, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import {
  NavController, ToastController, IonContent, IonHeader, IonToolbar, IonTitle, IonButtons, IonButton, IonFooter,
} from '@ionic/angular';
import { Clipboard } from '@capacitor/clipboard';
import { RecipeStorage } from '../../services/recipe-storage';
import { BakeStorage } from '../../services/bake-storage';
import { PhotoService } from '../../services/photo';
import { Recipe, Ingredient } from '../../models/recipe';
import { Bake } from '../../models/bake';
import { parseIngredientList, formatQuantity } from '../../utils/parse-ingredient';

@Component({
  selector: 'app-edit-recipe',
  templateUrl: './edit-recipe.page.html',
  styleUrls: ['./edit-recipe.page.scss'],
  imports: [IonContent, IonHeader, IonToolbar, IonTitle, IonButtons, IonButton, IonFooter, FormsModule],
})
export class EditRecipePage implements OnInit {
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

  constructor(
    private route: ActivatedRoute,
    private nav: NavController,
    private recipeStorage: RecipeStorage,
    private bakeStorage: BakeStorage,
    private photos: PhotoService,
    private toasts: ToastController,
  ) {}

  async ngOnInit() {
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
  async addPhoto(from: 'camera' | 'album') {
    const photo = await this.photos.pick(from);
    if (photo) this.coverPhoto.set(photo);
  }

  removePhoto() {
    this.coverPhoto.set(undefined);
  }

  // Ingredients
  addIngredients(text: string) {
    const parsed = parseIngredientList(text);
    if (parsed.length) this.ingredients.update((list) => [...list, ...parsed]);
  }

  addTyped() {
    this.addIngredients(this.newIngredient());
    this.newIngredient.set('');
  }

  onIngredientPaste(event: ClipboardEvent) {
    const text = event.clipboardData?.getData('text') ?? '';
    if (text.includes('\n')) {
      event.preventDefault();
      this.addIngredients(text);
    }
  }

  removeIngredient(index: number) {
    this.ingredients.update((list) => list.filter((_, i) => i !== index));
  }

  async pasteIngredients() {
    const text = await this.readClipboard();
    if (text) this.addIngredients(text);
  }

  // Steps

  async pasteSteps() {
    const text = await this.readClipboard();
    if (!text) return;
    this.stepsText.update((current) =>
      (current.trim() ? current.trimEnd() + '\n' : '') + text.trim(),
    );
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
  async save() {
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

  cancel() {
    this.goBack();
  }

  // undo
  async deleteRecipe() {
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
        { text: 'Undo', role: 'cancel', handler: () => { void this.restore(recipe, bakes); } },
      ],
    });
    await toast.present();
  }

  private async restore(recipe: Recipe, bakes: Bake[]) {
    await this.recipeStorage.save(recipe);
    await Promise.all(bakes.map((b) => this.bakeStorage.save(b)));
  }

  private goBack() {
    this.nav.navigateBack(this.existing ? `/recipes/${this.existing.id}` : '/tabs/recipes');
  }
}

function toSteps(text: string): string[] {
  return text
    .split(/\r?\n/)
    .map((s) => s.replace(/^(\d+[.)]|[-•*])\s*/, '').trim())
    .filter(Boolean);
}