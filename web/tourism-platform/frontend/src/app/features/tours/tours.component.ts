import { Component, computed, inject, signal } from '@angular/core';
import { TourApiService } from '../../core/services/tour-api.service';
import { Tour } from '../../models/models';
import { SectionHeadingComponent } from '../../shared/components/section-heading.component';
import { TourCardComponent } from '../../shared/components/tour-card.component';

@Component({
  selector: 'app-tours',
  standalone: true,
  imports: [TourCardComponent, SectionHeadingComponent],
  templateUrl: './tours.component.html'
})
export class ToursComponent {
  private readonly api = inject(TourApiService);

  readonly filter = signal('All');
  readonly loading = signal(true);
  readonly error = signal('');
  readonly tours = signal<Tour[]>([]);

  readonly filters = ['All', 'Adventure', 'Cultural', 'Beach', 'Wildlife', 'Family', 'Honeymoon', 'Luxury', 'Wellness'] as const;

  readonly filtered = computed(() => {
    const selected = this.filter();
    const items = this.tours();

    return selected === 'All'
      ? items
      : items.filter(tour => tour.type === selected);
  });

  constructor() {
    this.api.listPublic({ page: 1, limit: 100 }).subscribe({
      next: response => {
        this.tours.set(response.items.map(item => this.api.toViewModel(item)));
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.error.set('We could not load journeys right now.');
      }
    });
  }
}
