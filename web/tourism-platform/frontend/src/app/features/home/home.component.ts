import { NgOptimizedImage } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';

import { DestinationApiService } from '../../core/services/destination-api.service';
import { TourApiService } from '../../core/services/tour-api.service';
import { TESTIMONIALS } from '../../data/testimonials';
import { Destination } from '../../models/models';
import { Tour } from '../../models/models';

import { ButtonComponent } from '../../shared/components/button.component';
import { DestinationCardComponent } from '../../shared/components/destination-card.component';
import { SectionHeadingComponent } from '../../shared/components/section-heading.component';
import { TestimonialCardComponent } from '../../shared/components/testimonial-card.component';
import { TourCardComponent } from '../../shared/components/tour-card.component';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    NgOptimizedImage,
    RouterLink,
    DestinationCardComponent,
    TourCardComponent,
    TestimonialCardComponent,
    SectionHeadingComponent,
    ButtonComponent,
    RevealDirective
  ],
  templateUrl: './home.component.html'
})
export class HomeComponent {
  private readonly destinationsApi = inject(DestinationApiService);
  private readonly toursApi = inject(TourApiService);

  destinations: Destination[] = [];
  tours: Tour[] = [];
  testimonials = TESTIMONIALS;
  loading = true;
  error = '';

  constructor() {
    forkJoin({
      destinations: this.destinationsApi.listPublic({ page: 1, limit: 4 }),
      tours: this.toursApi.listPublic({ page: 1, limit: 3 })
    }).subscribe({
      next: response => {
        this.destinations = response.destinations.items.map(item =>
          this.destinationsApi.toViewModel(item)
        );
        this.tours = response.tours.items.map(item =>
          this.toursApi.toViewModel(item)
        );
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.error = 'Some content could not be loaded.';
      }
    });
  }
}
