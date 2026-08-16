import { Component, computed, inject } from "@angular/core";
import { ActivatedRoute, RouterLink } from "@angular/router";
import { NgOptimizedImage } from "@angular/common";
import { DESTINATIONS } from "../../../data/destinations";
import { GalleryComponent } from "../../../shared/components/gallery.component";
import { ButtonComponent } from "../../../shared/components/button.component";
import { SectionHeadingComponent } from "../../../shared/components/section-heading.component";
@Component({
  selector: "app-destination-detail",
  standalone: true,
  imports: [
    NgOptimizedImage,
    RouterLink,
    GalleryComponent,
    ButtonComponent,
    SectionHeadingComponent,
  ],
  template: `@if(destination(); as d){<main class="pt-20"><section class="container-page py-6"><div class="relative aspect-[16/9] overflow-hidden rounded-[2rem] sm:aspect-[2/1]"><img [ngSrc]="d.image" fill priority sizes="100vw" [alt]="d.name" class="object-cover"><div class="absolute inset-0 bg-gradient-to-t from-ocean/70 to-transparent"></div><div class="absolute bottom-7 left-7 text-white sm:bottom-10 sm:left-10"><div class="text-xs font-extrabold uppercase tracking-[.2em] text-sunset">{{d.region}}</div><h1 class="display mt-2 text-5xl font-semibold sm:text-7xl">{{d.name}}</h1></div></div></section><section class="section-pad"><div class="container-page grid gap-14 lg:grid-cols-[1.15fr_.85fr]"><div><div class="eyebrow">The feeling</div><h2 class="display mt-3 text-4xl font-semibold text-ocean sm:text-5xl">{{d.description}}</h2><div class="mt-8"><app-gallery [images]="d.gallery"/></div></div><aside class="rounded-3xl bg-sand p-7 lg:sticky lg:top-28 lg:h-fit"><div class="text-xs font-extrabold uppercase tracking-[.18em] text-terracotta">Best time</div><div class="mt-2 text-2xl font-extrabold text-ocean">{{d.bestTime}}</div><div class="my-7 h-px bg-ocean/10"></div><div class="text-xs font-extrabold uppercase tracking-[.18em] text-terracotta">Nearby</div><ul class="mt-4 grid gap-3">@for(n of d.nearby; track n){<li class="text-sm text-ink/70">• {{n}}</li>}</ul><app-button link="/contact" label="Plan this destination" class="mt-7">Plan this destination</app-button></aside></div></section><section class="bg-sand section-pad"><div class="container-page"><app-section-heading eyebrow="Do more than see it" title="Things to do"/><div class="mt-10 grid gap-4 md:grid-cols-2">@for(item of d.thingsToDo; track item){<div class="rounded-3xl bg-white p-6"><span class="text-xs font-extrabold text-terracotta">0{{d.thingsToDo.indexOf(item)+1}}</span><h3 class="display mt-3 text-2xl font-semibold text-ocean">{{item}}</h3></div>}</div></div></section><section class="section-pad"><div class="container-page rounded-[2rem] bg-ocean p-8 text-white sm:p-12"><div class="max-w-2xl"><div class="eyebrow text-sunset">Map & orientation</div><h2 class="display mt-3 text-4xl font-semibold">{{d.name}} on the island</h2><div class="mt-7 grid h-64 place-items-center rounded-3xl bg-white/10 text-sm text-white/50">Interactive map placeholder · connect Google Maps / Mapbox later</div></div></div></section></main>}`,
})
export class DestinationDetailComponent {
  private route = inject(ActivatedRoute);
  destination = computed(() =>
    DESTINATIONS.find(
      (d) => d.slug === this.route.snapshot.paramMap.get("slug"),
    ),
  );
}
