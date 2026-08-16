import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DestinationApiService } from '../../../core/services/destination-api.service';
import { DestinationEntity } from '../../../shared/models/api.models';

@Component({
  standalone: true,
  imports: [RouterLink],
  templateUrl: './admin-destination-list.component.html'
})
export class AdminDestinationListComponent {
  private readonly api = inject(DestinationApiService);
  readonly items = signal<DestinationEntity[]>([]);
  readonly error = signal('');

  constructor() { this.load(); }

  load(): void {
    this.api.adminList({ page: 1, limit: 100 }).subscribe({
      next: result => this.items.set(result.items),
      error: () => this.error.set('Could not load destinations.')
    });
  }

  delete(id: string): void {
    if (!confirm('Delete this destination?')) return;
    this.api.remove(id).subscribe({
      next: () => this.load(),
      error: () => this.error.set('Could not delete destination.')
    });
  }
}
