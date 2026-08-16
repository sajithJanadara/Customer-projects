import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DestinationApiService } from '../../../core/services/destination-api.service';
import { Destination } from '../../../models/models';
import { BadgeComponent } from '../../../shared/components/badge.component';
import { GalleryComponent } from '../../../shared/components/gallery.component';

@Component({
  selector: 'app-destination-detail',
  standalone: true,
  imports: [BadgeComponent, GalleryComponent, RouterLink],
  templateUrl: './destination-detail.component.html'
})
export class DestinationDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly api = inject(DestinationApiService);

  readonly destination = signal<Destination | null>(null);
  readonly loading = signal(true);

  constructor() {
    const slug = this.route.snapshot.paramMap.get('slug');
    if (!slug) {
      this.loading.set(false);
      return;
    }

    this.api.getPublic(slug).subscribe({
      next: value => {
        this.destination.set(this.api.toViewModel(value));
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.destination.set(null);
      }
    });
  }
}
