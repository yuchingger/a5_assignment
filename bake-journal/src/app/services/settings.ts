import { Injectable, signal } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

export type TextSize = 'normal' | 'large' | 'xlarge';

const SCALE: Record<TextSize, number> = { normal: 1, large: 1.15, xlarge: 1.3 };
const KEY = 'textSize';

@Injectable({ providedIn: 'root' })
export class SettingsService {
  readonly textSize = signal<TextSize>('normal');
  async load(): Promise<void> {
    const { value } = await Preferences.get({ key: KEY });
    if (value === 'normal' || value === 'large' || value === 'xlarge') {
      this.apply(value);
    }
  }

  async setTextSize(size: TextSize): Promise<void> {
    this.apply(size);
    await Preferences.set({ key: KEY, value: size });
  }

  private apply(size: TextSize): void {
    this.textSize.set(size);
    document.documentElement.style.fontSize = `${SCALE[size] * 100}%`;
  }
}
