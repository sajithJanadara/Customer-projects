import { Component, computed, inject, signal } from '@angular/core';
import { DestinationApiService } from '../../core/services/destination-api.service';
import { Destination } from '../../models/models';
import { DestinationCardComponent } from '../../shared/components/destination-card.component';
import { SectionHeadingComponent } from '../../shared/components/section-heading.component';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-destinations',
  standalone: true,
  imports: [DestinationCardComponent, SectionHeadingComponent, RevealDirective],
  templateUrl: './destinations.component.html'
})
export class DestinationsComponent {
  private readonly api = inject(DestinationApiService);

  readonly region = signal('All');
  readonly regions = ['All', 'Hill Country', 'South Coast', 'Cultural Triangle', 'Wildlife', 'East Coast'];
  readonly destinations = signal<Destination[]>([]);
  readonly loading = signal(true);
  readonly error = signal('');

  readonly filtered = computed(() => {
    const selected = this.region();
    const items = this.destinations();

    return selected === 'All'
      ? items
      : items.filter(item => item.region === selected);
  });

  constructor() {
    this.api.listPublic({ page: 1, limit: 100 }).subscribe({
      next: response => {
        this.destinations.set(response.items.map(item => this.api.toViewModel(item)));
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.error.set('We could not load destinations right now.');
      }
    });
  }
}
