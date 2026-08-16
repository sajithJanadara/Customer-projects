import { Component, inject, signal } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { BlogApiService } from '../../../core/services/blog-api.service';
import { BlogPost } from '../../../models/models';

@Component({
  selector: 'app-blog-detail',
  standalone: true,
  imports: [NgOptimizedImage, RouterLink],
  templateUrl: './blog-detail.component.html'
})
export class BlogDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly api = inject(BlogApiService);

  readonly post = signal<BlogPost | null>(null);
  readonly loading = signal(true);

  constructor() {
    const slug = this.route.snapshot.paramMap.get('slug');
    if (!slug) {
      this.loading.set(false);
      return;
    }

    this.api.getPublic(slug).subscribe({
      next: value => {
        this.post.set(this.api.toViewModel(value));
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.post.set(null);
      }
    });
  }
}
