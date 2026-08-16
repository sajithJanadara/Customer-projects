import { Component, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BlogApiService } from '../../../core/services/blog-api.service';
import { BlogEntity } from '../../../shared/models/api.models';

@Component({
  standalone: true,
  imports: [DatePipe, RouterLink],
  templateUrl: './admin-blog-list.component.html'
})
export class AdminBlogListComponent {
  private readonly api = inject(BlogApiService);
  readonly items = signal<BlogEntity[]>([]);
  readonly error = signal('');

  constructor() { this.load(); }

  load(): void {
    this.api.adminList({ page: 1, limit: 100 }).subscribe({
      next: value => this.items.set(value.items),
      error: () => this.error.set('Could not load blog posts.')
    });
  }

  delete(id: string): void {
    if (!confirm('Delete this post?')) return;
    this.api.remove(id).subscribe({
      next: () => this.load(),
      error: () => this.error.set('Could not delete post.')
    });
  }
}
