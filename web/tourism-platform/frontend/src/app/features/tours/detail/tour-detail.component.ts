import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TourApiService } from '../../../core/services/tour-api.service';
import { Tour } from '../../../models/models';
import { BadgeComponent } from '../../../shared/components/badge.component';
import { ButtonComponent } from '../../../shared/components/button.component';

@Component({
  selector: 'app-tour-detail',
  standalone: true,
  imports: [BadgeComponent, ButtonComponent, RouterLink],
  templateUrl: './tour-detail.component.html'
})
export class TourDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly api = inject(TourApiService);

  readonly tour = signal<Tour | null>(null);
  readonly loading = signal(true);

  constructor() {
    const slug = this.route.snapshot.paramMap.get('slug');

    if (!slug) {
      this.loading.set(false);
      return;
    }

    this.api.getPublic(slug).subscribe({
      next: value => {
        this.tour.set(this.api.toViewModel(value));
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.tour.set(null);
      }
    });
  }
}
