import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { DESTINATIONS } from '../../data/destinations';
import { TESTIMONIALS } from '../../data/testimonials';
import { TOURS } from '../../data/tours';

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
    RevealDirective,
  ],
  template: `
    <!-- ========================================================= -->
    <!-- HERO -->
    <!-- ========================================================= -->

    <section
      class="relative min-h-[720px] overflow-hidden bg-ocean text-white"
    >
      <img
        ngSrc="https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=2200&q=86"
        fill
        priority
        sizes="100vw"
        alt="Palm-fringed Sri Lankan coast"
        class="object-cover"
      />

      <div
        class="absolute inset-0 bg-gradient-to-r from-ocean/90 via-ocean/55 to-ocean/15"
        aria-hidden="true"
      ></div>

      <div
        class="container-page relative flex min-h-[720px] items-end pb-16 pt-32 sm:pb-20 lg:items-center"
      >
        <div
          class="max-w-3xl"
          appReveal
        >
          <div
            class="mb-5 text-xs font-extrabold uppercase tracking-[.24em] text-sunset"
          >
            Travel deeper · Sri Lanka
          </div>

          <h1
            class="display text-5xl font-semibold leading-[.98] sm:text-7xl lg:text-8xl"
          >
            An island with a thousand ways to feel alive.
          </h1>

          <p
            class="mt-7 max-w-xl text-base leading-7 text-white/75 sm:text-lg"
          >
            Private journeys shaped around wild mornings, warm kitchens,
            ancient places and long afternoons by the sea.
          </p>

          <div class="mt-9 flex flex-wrap gap-3">
            <app-button
              link="/tours"
              label="Explore journeys"
              variant="light"
            >
              Explore journeys
              <span
                class="ml-2"
                aria-hidden="true"
              >
                ↗
              </span>
            </app-button>

            <a
              routerLink="/contact"
              class="inline-flex items-center rounded-full border border-white/30 px-6 py-3.5 text-sm font-extrabold text-white transition hover:bg-white/10"
            >
              Build my trip
            </a>
          </div>
        </div>
      </div>

      <div
        class="absolute bottom-6 right-6 hidden rounded-2xl border border-white/20 bg-white/10 px-5 py-4 backdrop-blur-md lg:block"
      >
        <div
          class="text-xs uppercase tracking-widest text-white/50"
        >
          Island note
        </div>

        <div class="mt-1 font-bold">
          Go slow. Stay curious.
        </div>
      </div>
    </section>

    <!-- ========================================================= -->
    <!-- DESTINATIONS -->
    <!-- ========================================================= -->

    <section class="section-pad">
      <div class="container-page">

        <app-section-heading
          eyebrow="The island, your way"
          title="Eight places. Endless detours."
          subtitle="From ancient capitals to cloud forests and warm southern water, build your route around the places that make you curious."
        />

        <div
          class="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          @for (destination of destinations; track destination.slug) {
            <div appReveal>
              <app-destination-card
                [destination]="destination"
              />
            </div>
          }
        </div>

      </div>
    </section>

    <!-- ========================================================= -->
    <!-- WHY SRI LANKA -->
    <!-- ========================================================= -->

    <section class="bg-sand section-pad">
      <div class="container-page">

        <div
          class="grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:items-end"
        >
          <app-section-heading
            eyebrow="Why Sri Lanka"
            title="Small island. Big contrast."
            subtitle="A few hours can move you from misty tea country to a tropical coast — without losing the feeling of place."
          />

          <div
            class="grid grid-cols-2 gap-4 sm:grid-cols-4"
          >

            <article
              class="rounded-3xl bg-white p-5"
              appReveal
            >
              <div
                class="text-3xl"
                aria-hidden="true"
              >
                ◌
              </div>

              <h3
                class="mt-5 font-extrabold text-ocean"
              >
                Beaches
              </h3>

              <p
                class="mt-2 text-sm text-ink/55"
              >
                Warm water, hidden coves.
              </p>
            </article>

            <article
              class="rounded-3xl bg-white p-5"
              appReveal
            >
              <div
                class="text-3xl"
                aria-hidden="true"
              >
                ◉
              </div>

              <h3
                class="mt-5 font-extrabold text-ocean"
              >
                Wildlife
              </h3>

              <p
                class="mt-2 text-sm text-ink/55"
              >
                Leopards, elephants, birds.
              </p>
            </article>

            <article
              class="rounded-3xl bg-white p-5"
              appReveal
            >
              <div
                class="text-3xl"
                aria-hidden="true"
              >
                ⌘
              </div>

              <h3
                class="mt-5 font-extrabold text-ocean"
              >
                Culture
              </h3>

              <p
                class="mt-2 text-sm text-ink/55"
              >
                Temples, craft, living history.
              </p>
            </article>

            <article
              class="rounded-3xl bg-white p-5"
              appReveal
            >
              <div
                class="text-3xl"
                aria-hidden="true"
              >
                ✦
              </div>

              <h3
                class="mt-5 font-extrabold text-ocean"
              >
                Cuisine
              </h3>

              <p
                class="mt-2 text-sm text-ink/55"
              >
                Spice, seafood, home cooking.
              </p>
            </article>

          </div>
        </div>

      </div>
    </section>

    <!-- ========================================================= -->
    <!-- FEATURED TOURS -->
    <!-- ========================================================= -->

    <section class="section-pad">
      <div class="container-page">

        <div
          class="flex flex-col justify-between gap-6 sm:flex-row sm:items-end"
        >
          <app-section-heading
            eyebrow="Journeys worth taking"
            title="Go somewhere good."
            subtitle="A few starting points, then we shape the details around you."
          />

          <app-button
            link="/tours"
            label="View all journeys"
            variant="ghost"
          >
            All journeys →
          </app-button>
        </div>

        <div
          class="mt-12 grid gap-6 lg:grid-cols-3"
        >
          @for (tour of tours.slice(0, 3); track tour.slug) {
            <app-tour-card [tour]="tour" />
          }
        </div>

      </div>
    </section>

    <!-- ========================================================= -->
    <!-- TESTIMONIALS -->
    <!-- ========================================================= -->

    <section class="bg-ocean section-pad text-white">
      <div class="container-page">

        <div
          class="grid gap-10 lg:grid-cols-[.8fr_1.2fr]"
        >
          <div>
            <div
              class="eyebrow text-sunset"
            >
              Notes from the road
            </div>

            <h2
              class="display mt-3 text-4xl font-semibold sm:text-5xl"
            >
              “The itinerary had a pulse.”
            </h2>

            <p
              class="mt-5 max-w-md text-white/60"
            >
              We design around rhythm — busy mornings when they matter,
              empty afternoons when they don't.
            </p>
          </div>

          <div
            class="grid gap-5 md:grid-cols-3"
          >
            @for (testimonial of testimonials; track testimonial.name) {
              <app-testimonial-card
                [item]="testimonial"
              />
            }
          </div>
        </div>

      </div>
    </section>

    <!-- ========================================================= -->
    <!-- PHOTO GALLERY -->
    <!-- ========================================================= -->

    <section class="section-pad">
      <div class="container-page">

        <div
          class="grid grid-cols-2 gap-3 md:grid-cols-6"
        >
          <img
            ngSrc="https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=900&q=80"
            width="500"
            height="700"
            alt="Mountain landscape in Sri Lanka"
            class="h-64 w-full rounded-3xl object-cover md:col-span-2 md:h-80"
          />

          <img
            ngSrc="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80"
            width="500"
            height="700"
            alt="Tropical beach"
            class="h-64 w-full rounded-3xl object-cover md:col-span-2 md:h-80"
          />

          <img
            ngSrc="https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=900&q=80"
            width="500"
            height="700"
            alt="Sri Lankan wildlife landscape"
            class="h-64 w-full rounded-3xl object-cover md:col-span-2 md:h-80"
          />
        </div>

      </div>
    </section>

    <!-- ========================================================= -->
    <!-- NEWSLETTER -->
    <!-- ========================================================= -->

    <section class="pb-24">
      <div class="container-page">

        <div
          class="overflow-hidden rounded-[2rem] bg-terracotta p-8 text-white sm:p-12 lg:flex lg:items-center lg:justify-between"
        >
          <div>
            <div
              class="eyebrow text-white/70"
            >
              A little island mail
            </div>

            <h2
              class="display mt-3 text-4xl font-semibold"
            >
              Good places. Occasionally in your inbox.
            </h2>

            <p
              class="mt-3 max-w-xl text-white/75"
            >
              Travel ideas, seasonal notes and stories from local guides.
              No noise.
            </p>
          </div>

          <form
            class="mt-8 flex w-full max-w-md gap-2 lg:mt-0"
            (submit)="$event.preventDefault()"
          >
            <label
              for="newsletter-email"
              class="sr-only"
            >
              Email address
            </label>

            <input
              id="newsletter-email"
              type="email"
              required
              placeholder="Your email address"
              autocomplete="email"
              class="min-w-0 flex-1 rounded-full border-0 bg-white px-5 py-3.5 text-sm text-ink outline-none"
            />

            <button
              type="submit"
              class="rounded-full bg-ocean px-5 py-3.5 text-sm font-extrabold transition hover:bg-ocean/90"
            >
              Subscribe
            </button>
          </form>
        </div>

      </div>
    </section>
  `,
})
export class HomeComponent {
  readonly destinations = DESTINATIONS;
  readonly tours = TOURS;
  readonly testimonials = TESTIMONIALS;
}