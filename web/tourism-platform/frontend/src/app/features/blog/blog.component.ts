import { Component, computed, inject, signal } from '@angular/core';
import { BlogApiService } from '../../core/services/blog-api.service';
import { BlogPost } from '../../models/models';
import { BlogCardComponent } from '../../shared/components/blog-card.component';
import { SectionHeadingComponent } from '../../shared/components/section-heading.component';

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [BlogCardComponent, SectionHeadingComponent],
  templateUrl: './blog.component.html'
})
export class BlogComponent {
  private readonly api = inject(BlogApiService);

  readonly category = signal('All');
  readonly categories = ['All', 'Planning', 'Experiences', 'Wildlife'];
  readonly posts = signal<BlogPost[]>([]);
  readonly loading = signal(true);
  readonly error = signal('');

  readonly filtered = computed(() => {
    const category = this.category();
    return category === 'All'
      ? this.posts()
      : this.posts().filter(post => post.category === category);
  });

  constructor() {
    this.api.listPublic({ page: 1, limit: 100 }).subscribe({
      next: response => {
        this.posts.set(response.items.map(item => this.api.toViewModel(item)));
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.error.set('We could not load stories right now.');
      }
    });
  }
}
