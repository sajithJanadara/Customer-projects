import { Component, inject, output, signal } from '@angular/core';
import { HttpEventType } from '@angular/common/http';
import { MediaApiService } from '../../core/services/media-api.service';

@Component({
  selector: 'app-media-upload',
  standalone: true,
  templateUrl: './media-upload.component.html'
})
export class MediaUploadComponent {
  private readonly api = inject(MediaApiService);

  readonly uploaded = output<{ url: string; alt: string }>();
  readonly uploading = signal(false);
  readonly progress = signal(0);
  readonly error = signal('');

  upload(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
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
    this.progress.set(0);
    this.uploading.set(true);

    this.api.upload(file).subscribe({
      next: event => {
        if (event.type === HttpEventType.UploadProgress && event.total) {
          this.progress.set(Math.round((event.loaded / event.total) * 100));
        }

        if (event.type === HttpEventType.Response && event.body) {
          this.uploading.set(false);
          this.progress.set(100);
          this.uploaded.emit({
            url: event.body.url,
            alt: file.name
          });
        }
      },
      error: error => {
        this.uploading.set(false);
        this.error.set(error?.error?.message ?? 'Image upload failed.');
      }
    });
  }
}
