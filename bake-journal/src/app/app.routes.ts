import type { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./tabs/tabs.routes').then((m) => m.routes),
  },
  {
    path: 'recipes/new',
    loadComponent: () => import('./pages/edit-recipe/edit-recipe.page').then((m) => m.EditRecipePage),
  },
  {
    path: 'recipes/:id',
    loadComponent: () => import('./pages/recipe-detail/recipe-detail.page').then((m) => m.RecipeDetailPage),
  },
  {
    path: 'recipes/:id/edit',
    loadComponent: () => import('./pages/edit-recipe/edit-recipe.page').then((m) => m.EditRecipePage),
  },
  {
    path: 'bakes/new',
    loadComponent: () => import('./pages/log-bake/log-bake.page').then((m) => m.LogBakePage),
  },
];
