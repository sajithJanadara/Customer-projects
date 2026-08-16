import { DatePipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TourApiService } from '../../../core/services/tour-api.service';
import { TourEntity } from '../../../shared/models/api.models';

@Component({
  standalone: true,
  imports: [RouterLink, DatePipe],
  templateUrl: './admin-tour-list.component.html'
})
export class AdminTourListComponent {
  private readonly service = inject(TourApiService);
  readonly tours = signal<TourEntity[]>([]);
  readonly loading = signal(true);
  readonly error = signal('');

  constructor() {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.service.adminList({ page: 1, limit: 100 }).subscribe({
      next: response => {
        this.tours.set(response.items);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Could not load tours.');
        this.loading.set(false);
      }
    });
  }

  delete(id: string): void {
    if (!confirm('Delete this tour? This action cannot be undone.')) return;

    this.service.remove(id).subscribe({
      next: () => this.load(),
      error: () => this.error.set('Could not delete the tour.')
    });
  }
}
