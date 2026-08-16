import { Component, input, signal } from '@angular/core'; import { NgOptimizedImage } from '@angular/common';
@Component({selector:'app-gallery',standalone:true,imports:[NgOptimizedImage],templateUrl: './gallery.component.html'}) export class GalleryComponent{images=input<string[]>([]); active=signal<number|null>(null);}
