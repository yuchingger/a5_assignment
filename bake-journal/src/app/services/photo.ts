import { Injectable } from '@angular/core';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

@Injectable({ providedIn: 'root' })
export class PhotoService {
  async pick(from: 'camera' | 'album'): Promise<string | null> {
    try {
      const photo = await Camera.getPhoto({
        source: from === 'camera' ? CameraSource.Camera : CameraSource.Photos,
        resultType: CameraResultType.DataUrl,
        quality: 70,
        width: 1200,
        correctOrientation: true, 
      });
      return photo.dataUrl ?? null;
    } catch {
      return null; 
    }
  }
}