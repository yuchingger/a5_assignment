import { Component, inject } from '@angular/core';
import { Router, NavigationStart } from '@angular/router';
import { IonApp, IonRouterOutlet } from '@ionic/angular';

import { SettingsService } from './services/settings';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [IonApp, IonRouterOutlet],
})
export class AppComponent {
  constructor() {
    const router = inject(Router);
    const settings = inject(SettingsService);

    void settings.load();
    router.events.subscribe((event) => {
      if (event instanceof NavigationStart) {
        (document.activeElement as HTMLElement | null)?.blur();
      }
    });
  }
}
