import { Component, computed, signal } from "@angular/core";
import { DestinationCardComponent } from "../../shared/components/destination-card.component";
import { SectionHeadingComponent } from "../../shared/components/section-heading.component";
import { DESTINATIONS } from "../../data/destinations";
import { RevealDirective } from "../../shared/directives/reveal.directive";
@Component({
  selector: "app-destinations",
  standalone: true,
  imports: [DestinationCardComponent, SectionHeadingComponent, RevealDirective],
  template: `<main class="pt-28"><section class="bg-sand section-pad"><div class="container-page"><app-section-heading eyebrow="Places to begin" title="Find your version of Sri Lanka." subtitle="Filter by landscape, then follow your curiosity. Every destination has a different rhythm."/><div class="mt-10 flex flex-wrap gap-2">@for(r of regions; track r){<button (click)="region.set(r)" [class.bg-ocean]="region()===r" [class.text-white]="region()===r" class="rounded-full bg-white px-4 py-2.5 text-xs font-extrabold text-ocean shadow-sm">{{r}}</button>}</div></div></section><section class="section-pad"><div class="container-page grid gap-6 sm:grid-cols-2 lg:grid-cols-4">@for(d of filtered(); track d.slug){<div appReveal><app-destination-card [destination]="d"/></div>}</div></section></main>`,
})
export class DestinationsComponent {
  region = signal("All");
  regions = [
    "All",
    "Hill Country",
    "South Coast",
    "Cultural Triangle",
    "Wildlife",
    "East Coast",
  ];
  filtered = computed(() =>
    this.region() === "All"
      ? DESTINATIONS
      : DESTINATIONS.filter((d) => d.region === this.region()),
  );
}
