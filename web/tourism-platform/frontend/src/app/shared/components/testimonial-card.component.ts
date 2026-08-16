import { Component, input } from '@angular/core'; import { NgOptimizedImage } from '@angular/common'; import { Testimonial } from '../../models/models';
@Component({selector:'app-testimonial-card',standalone:true,imports:[NgOptimizedImage],templateUrl: './testimonial-card.component.html'}) export class TestimonialCardComponent{item=input.required<Testimonial>();}
