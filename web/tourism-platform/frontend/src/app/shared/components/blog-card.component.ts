import { Component, input } from '@angular/core'; import { NgOptimizedImage } from '@angular/common'; import { RouterLink } from '@angular/router'; import { BlogPost } from '../../models/models';
@Component({selector:'app-blog-card',standalone:true,imports:[NgOptimizedImage,RouterLink],templateUrl: './blog-card.component.html'}) export class BlogCardComponent{post=input.required<BlogPost>();}
