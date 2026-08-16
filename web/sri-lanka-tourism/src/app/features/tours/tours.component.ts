import {
  Component,
  computed,
  signal,
} from '@angular/core';

import { TOURS } from '../../data/tours';
import { SectionHeadingComponent } from '../../shared/components/section-heading.component';
import { TourCardComponent } from '../../shared/components/tour-card.component';

@Component({
  selector: 'app-tours',
  standalone: true,
  imports: [
    TourCardComponent,
    SectionHeadingComponent,
  ],
  template: `
    <main class="pt-28">

      <!-- Header -->
      <section class="bg-sand section-pad">
        <div class="container-page">

          <app-section-heading
            eyebrow="Curated journeys"
            title="Start with a feeling, not a checklist."
            subtitle="Our sample journeys are intentionally flexible. Pick a direction and we'll shape the pace around you."
          />

          <!-- Filters -->
          <div
            class="mt-10 flex flex-wrap gap-2"
            role="group"
            aria-label="Filter tours"
          >
            @for (filterOption of filters; track filterOption) {
              <button
                type="button"
                (click)="filter.set(filterOption)"
                [attr.aria-pressed]="filter() === filterOption"
                [class.bg-ocean]="filter() === filterOption"
                [class.text-white]="filter() === filterOption"
                class="rounded-full bg-white px-4 py-2.5 text-xs font-extrabold text-ocean transition hover:bg-ocean hover:text-white"
              >
                {{ filterOption }}
              </button>
            }
          </div>

        </div>
      </section>

      <!-- Tours -->
      <section
        class="section-pad"
        aria-labelledby="tour-results-heading"
      >
        <div class="container-page">

          <h2
            id="tour-results-heading"
            class="sr-only"
          >
            Available Sri Lanka tours
          </h2>

          @if (filtered().length > 0) {
            <div
              class="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
            >
              @for (tour of filtered(); track tour.slug) {
                <app-tour-card [tour]="tour" />
              }
            </div>
          } @else {
            <div
              class="rounded-3xl bg-sand p-12 text-center"
            >
              <h3
                class="display text-3xl font-semibold text-ocean"
              >
                No journeys found
              </h3>

              <p class="mt-3 text-ink/60">
                Try another travel style.
              </p>
            </div>
          }

        </div>
      </section>

    </main>
  `,
})
export class ToursComponent {
  readonly filter = signal('All');

  readonly filters = [
    'All',
    'Adventure',
    'Cultural',
    'Beach',
    'Wildlife',
  ] as const;

  readonly filtered = computed(() => {
    const selectedFilter = this.filter();

    if (selectedFilter === 'All') {
      return TOURS;
    }

    return TOURS.filter(
      (tour) => tour.type === selectedFilter,
    );
  });
}