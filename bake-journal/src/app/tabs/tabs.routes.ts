import { Routes } from '@angular/router';
import { TabsPage } from './tabs.page';

export const routes: Routes = [
  {
    path: 'tabs',
    component: TabsPage,
    children: [
      {
        path: 'recipes',
        loadComponent: () =>
          import('../pages/recipes/recipes.page').then((m) => m.RecipesPage),
      },
      {
        path: 'journal',
        loadComponent: () =>
          import('../pages/journal/journal.page').then((m) => m.JournalPage),
      },
      {
        path: 'settings',
        loadComponent: () =>
          import('../pages/settings/settings.page').then((m) => m.SettingsPage),
      },
      { path: '', redirectTo: '/tabs/recipes', pathMatch: 'full' },
    ],
  },
  { path: '', redirectTo: '/tabs/recipes', pathMatch: 'full' },
];

