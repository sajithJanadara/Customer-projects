import { NgOptimizedImage } from "@angular/common";
import { Component, input } from "@angular/core";
import { RouterLink } from "@angular/router";
import { Tour } from "src/app/models/models";
import { BadgeComponent } from "./badge.component";

@Component({
  selector: 'app-tour-card',
  standalone: true,
  imports: [NgOptimizedImage, RouterLink, BadgeComponent],
  template: `
    <article class="group overflow-hidden rounded-3xl bg-white shadow-soft">
      <a
        [routerLink]="['/tours', tour().slug]"
        class="block"
      >
        <div class="relative aspect-[16/10] overflow-hidden">
          <img
            [ngSrc]="tour().image"
            fill
            sizes="(max-width:768px) 100vw, 33vw"
            [alt]="tour().title"
            class="object-cover transition duration-700 group-hover:scale-105"
          />

          <div class="absolute left-4 top-4">
            <app-badge [text]="tour().type" />
          </div>
        </div>

        <div class="p-6">
          <div class="flex items-center justify-between gap-4">
            <h3 class="display text-2xl font-semibold text-ocean">
              {{ tour().title }}
            </h3>

            <span class="text-sm font-extrabold text-terracotta">
              &#36;{{ tour().price }}
            </span>
          </div>

          <p class="mt-2 text-sm text-ink/55">
            {{ tour().duration }} · Private journey
          </p>

          <p class="mt-4 text-sm leading-6 text-ink/65">
            {{ tour().summary }}
          </p>

          <div class="mt-5 flex flex-wrap gap-2">
            @for (h of tour().highlights.slice(0, 3); track h) {
              <span
                class="rounded-full bg-sand px-3 py-1 text-xs font-bold text-ink/70"
              >
                {{ h }}
              </span>
            }
          </div>
        </div>
      </a>
    </article>
  `
})
export class TourCardComponent {
  tour = input.required<Tour>();
}