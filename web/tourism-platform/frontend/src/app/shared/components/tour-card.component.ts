import { NgOptimizedImage } from "@angular/common";
import { Component, input } from "@angular/core";
import { RouterLink } from "@angular/router";
import { Tour } from "src/app/models/models";
import { BadgeComponent } from "./badge.component";

@Component({
  selector: 'app-tour-card',
  standalone: true,
  imports: [NgOptimizedImage, RouterLink, BadgeComponent],
  templateUrl: './tour-card.component.html'
})
export class TourCardComponent {
  tour = input.required<Tour>();
}