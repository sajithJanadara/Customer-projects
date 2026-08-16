import { NgOptimizedImage } from '@angular/common';
import {
  Component,
  computed,
  inject,
} from '@angular/core';
import {
  ActivatedRoute,
  RouterLink,
} from '@angular/router';

import { TOURS } from '../../../data/tours';
import { BadgeComponent } from '../../../shared/components/badge.component';
import { ButtonComponent } from '../../../shared/components/button.component';

@Component({
  selector: 'app-tour-detail',
  standalone: true,
  imports: [
    NgOptimizedImage,
    BadgeComponent,
    ButtonComponent,
    RouterLink,
  ],
  template: `
    @if (tour(); as t) {
      <main class="pt-20">

        <!-- Hero -->
        <section class="container-page py-6">
          <div
            class="relative aspect-[16/9] overflow-hidden rounded-[2rem]"
          >
            <img
              [ngSrc]="t.image"
              fill
              priority
              sizes="100vw"
              [alt]="t.title"
              class="object-cover"
            />

            <div
              class="absolute inset-0 bg-gradient-to-t from-ocean/80 to-transparent"
            ></div>

            <div
              class="absolute bottom-7 left-7 max-w-3xl text-white sm:bottom-10 sm:left-10"
            >
              <app-badge [text]="t.type" />

              <h1
                class="display mt-3 text-5xl font-semibold sm:text-7xl"
              >
                {{ t.title }}
              </h1>

              <p
                class="mt-3 max-w-2xl text-white/75"
              >
                {{ t.summary }}
              </p>
            </div>
          </div>
        </section>

        <!-- Itinerary -->
        <section class="section-pad">
          <div
            class="container-page grid gap-14 lg:grid-cols-[1.1fr_.65fr]"
          >

            <!-- Main itinerary -->
            <div>
              <div class="eyebrow">
                The route
              </div>

              <h2
                class="display mt-3 text-4xl font-semibold text-ocean sm:text-5xl"
              >
                {{ t.days }} days, thoughtfully paced.
              </h2>

              <div class="mt-10 grid gap-4">
                @for (day of t.itinerary; track day.day) {
                  <article
                    class="grid grid-cols-[48px_1fr] gap-4 rounded-3xl bg-white p-5 shadow-soft"
                  >
                    <div
                      class="grid h-12 w-12 place-items-center rounded-2xl bg-sand text-xs font-extrabold text-terracotta"
                    >
                      {{ day.day }}
                    </div>

                    <div>
                      <h3
                        class="display text-2xl font-semibold text-ocean"
                      >
                        {{ day.title }}
                      </h3>

                      <p
                        class="mt-1 text-sm leading-6 text-ink/60"
                      >
                        {{ day.description }}
                      </p>
                    </div>
                  </article>
                }
              </div>
            </div>

            <!-- Booking summary -->
            <aside
              class="h-fit rounded-3xl bg-ocean p-7 text-white lg:sticky lg:top-28"
            >
              <div
                class="text-xs font-extrabold uppercase tracking-[.18em] text-white/50"
              >
                From
              </div>

              <div
                class="mt-1 text-4xl font-extrabold"
              >
                &#36;{{ t.price }}
              </div>

              <div
                class="mt-2 text-sm text-white/55"
              >
                per person · sample private journey
              </div>

              <app-button
                link="/contact"
                label="Enquire about this journey"
                variant="light"
                class="mt-7"
              >
                Enquire now
              </app-button>

              <div
                class="my-7 h-px bg-white/10"
              ></div>

              <h3 class="font-extrabold">
                Highlights
              </h3>

              <ul
                class="mt-4 grid gap-2 text-sm text-white/70"
              >
                @for (highlight of t.highlights; track highlight) {
                  <li>
                    <span aria-hidden="true">✓</span>
                    {{ highlight }}
                  </li>
                }
              </ul>
            </aside>
          </div>
        </section>

        <!-- Included / Excluded -->
        <section class="bg-sand section-pad">
          <div
            class="container-page grid gap-10 md:grid-cols-2"
          >

            <!-- Included -->
            <div>
              <div class="eyebrow">
                Included
              </div>

              <ul class="mt-5 grid gap-3">
                @for (item of t.includes; track item) {
                  <li
                    class="rounded-2xl bg-white p-4 text-sm font-bold text-ocean"
                  >
                    <span aria-hidden="true">✓</span>
                    {{ item }}
                  </li>
                }
              </ul>
            </div>

            <!-- Excluded -->
            <div>
              <div class="eyebrow">
                Not included
              </div>

              <ul class="mt-5 grid gap-3">
                @for (item of t.excludes; track item) {
                  <li
                    class="rounded-2xl bg-white/60 p-4 text-sm text-ink/60"
                  >
                    <span aria-hidden="true">—</span>
                    {{ item }}
                  </li>
                }
              </ul>
            </div>

          </div>
        </section>

        <!-- Back to tours -->
        <section class="section-pad">
          <div class="container-page">
            <a
              routerLink="/tours"
              class="inline-flex items-center rounded-full bg-sand px-5 py-3 text-sm font-extrabold text-ocean transition hover:bg-ocean hover:text-white"
            >
              ← Back to all journeys
            </a>
          </div>
        </section>

      </main>
    } @else {
      <!-- Not found -->
      <main class="pt-32">
        <section class="section-pad">
          <div class="container-page text-center">
            <div class="eyebrow">
              Journey not found
            </div>

            <h1
              class="display mt-4 text-5xl font-semibold text-ocean"
            >
              We couldn't find that journey.
            </h1>

            <p
              class="mx-auto mt-5 max-w-xl text-ink/60"
            >
              The tour may have been removed or the URL may be incorrect.
            </p>

            <a
              routerLink="/tours"
              class="mt-8 inline-flex rounded-full bg-ocean px-6 py-3.5 text-sm font-extrabold text-white transition hover:bg-ocean/90"
            >
              Explore all journeys
            </a>
          </div>
        </section>
      </main>
    }
  `,
})
export class TourDetailComponent {
  private readonly route = inject(ActivatedRoute);

  readonly tour = computed(() => {
    const slug = this.route.snapshot.paramMap.get('slug');

    return TOURS.find((tour) => tour.slug === slug);
  });
}