import { Component, inject, signal } from '@angular/core';
import { HttpEventType } from '@angular/common/http';
import { MediaApiService } from '../../../core/services/media-api.service';

@Component({
  standalone: true,
  templateUrl: './admin-media.component.html'
})
export class AdminMediaComponent {
  private readonly api = inject(MediaApiService);

  readonly uploading = signal(false);
  readonly progress = signal(0);
  readonly result = signal('');
  readonly error = signal('');

  upload(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    if (!file) return;

    if (!file.type.startsWith('image/')) {
      this.error.set('Only image files are allowed.');
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      this.error.set('Maximum image size is 10 MB.');
      return;
    }

    this.error.set('');
    this.result.set('');
    this.progress.set(0);
    this.uploading.set(true);

    this.api.upload(file).subscribe({
      next: event => {
        if (event.type === HttpEventType.UploadProgress && event.total) {
          this.progress.set(Math.round((event.loaded / event.total) * 100));
        }

        if (event.type === HttpEventType.Response) {
          this.progress.set(100);
          this.result.set(event.body?.url ?? 'Upload completed.');
          this.uploading.set(false);
        }
      },
      error: error => {
        this.uploading.set(false);
        this.error.set(error?.error?.message ?? 'Image upload failed.');
      }
    });
  }
}
