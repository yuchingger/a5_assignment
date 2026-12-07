import { Component, computed, inject } from '@angular/core';
import { IonContent, IonRange, type RangeCustomEvent } from '@ionic/angular';

import { PageHeaderComponent } from '../../components/page-header/page-header.component';
import { SettingsService, type TextSize } from '../../services/settings';

const SIZES: TextSize[] = ['normal', 'large', 'xlarge'];
const NAMES = ['Default', 'Large', 'Extra large'];

@Component({
  selector: 'app-settings',
  templateUrl: './settings.page.html',
  styleUrls: ['./settings.page.scss'],
  imports: [IonContent, IonRange, PageHeaderComponent],
})
export class SettingsPage {
  private settings = inject(SettingsService);

  readonly sizeIndex = computed(() => SIZES.indexOf(this.settings.textSize()));
  readonly sizeName = computed(() => NAMES[this.sizeIndex()]);

  onSize(event: RangeCustomEvent): void {
    const index = event.detail.value as number;
    if (SIZES[index] !== this.settings.textSize()) {
      void this.settings.setTextSize(SIZES[index]);
    }
  }
}
