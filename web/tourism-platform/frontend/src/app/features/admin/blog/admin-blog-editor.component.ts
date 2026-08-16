import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { BlogApiService } from '../../../core/services/blog-api.service';
import { MediaUploadComponent } from '../../../shared/components/media-upload.component';


@Component({
  standalone: true,
  imports: [ReactiveFormsModule, MediaUploadComponent],
  templateUrl: './admin-blog-editor.component.html'
})
export class AdminBlogEditorComponent {
  private readonly fb = inject(FormBuilder);
  private readonly api = inject(BlogApiService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly editing = signal(false);
  readonly saving = signal(false);
  readonly error = signal('');

  readonly form = this.fb.nonNullable.group({
    title: ['', Validators.required],
    slug: ['', Validators.required],
    category: ['', Validators.required],
    excerpt: ['', Validators.required],
    content: ['', Validators.required],
    heroImageUrl: [''],
    heroImageAlt: [''],
    status: this.fb.nonNullable.control<'DRAFT' | 'PUBLISHED'>('DRAFT')
  });

  constructor() {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) return;

    this.editing.set(true);
    this.api.adminGet(id).subscribe({
      next: post => this.form.patchValue({
        title: post.title,
        slug: post.slug,
        category: post.category,
        excerpt: post.excerpt,
        content: post.content,
        heroImageUrl: post.heroImage.url,
        heroImageAlt: post.heroImage.alt,
        status: post.status
      }),
      error: () => this.error.set('Could not load post.')
    });
  }

  onHeroUploaded(asset: { url: string; alt: string }): void {
    this.form.patchValue({
      heroImageUrl: asset.url,
      heroImageAlt: asset.alt
    });
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();
    const payload = {
      title: value.title,
      slug: value.slug,
      category: value.category,
      excerpt: value.excerpt,
      content: value.content,
      heroImage: { url: value.heroImageUrl, alt: value.heroImageAlt || value.title },
      status: value.status
    };

    const id = this.route.snapshot.paramMap.get('id');
    const request = id
      ? this.api.update(id, payload)
      : this.api.create({ ...payload, customerId: '' });

    this.saving.set(true);

    request.subscribe({
      next: () => this.router.navigateByUrl('/admin/blog'),
      error: error => {
        this.saving.set(false);
        this.error.set(error?.error?.message ?? 'Could not save post.');
      }
    });
  }
}
