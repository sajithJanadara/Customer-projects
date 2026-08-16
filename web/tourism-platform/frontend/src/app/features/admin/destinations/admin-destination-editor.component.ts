import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { DestinationApiService } from '../../../core/services/destination-api.service';
import { MediaUploadComponent } from '../../../shared/components/media-upload.component';


@Component({
  standalone: true,
  imports: [ReactiveFormsModule, MediaUploadComponent],
  templateUrl: './admin-destination-editor.component.html'
})
export class AdminDestinationEditorComponent {
  private readonly fb = inject(FormBuilder);
  private readonly api = inject(DestinationApiService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly saving = signal(false);
  readonly error = signal('');
  readonly editing = signal(false);

  readonly regions = ['Hill Country', 'South Coast', 'Cultural Triangle', 'Wildlife', 'East Coast'];

  readonly form = this.fb.nonNullable.group({
    name: ['', Validators.required],
    slug: ['', Validators.required],
    region: ['Hill Country', Validators.required],
    teaser: ['', Validators.required],
    description: ['', Validators.required],
    bestTime: [''],
    nearbyText: [''],
    thingsToDoText: [''],
    heroImageUrl: [''],
    heroImageAlt: [''],
    status: this.fb.nonNullable.control<'DRAFT' | 'PUBLISHED'>('DRAFT')
  });

  constructor() {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) return;

    this.editing.set(true);
    this.api.adminGet(id).subscribe({
      next: item => this.form.patchValue({
        name: item.name,
        slug: item.slug,
        region: item.region,
        teaser: item.teaser,
        description: item.description,
        bestTime: item.bestTime,
        nearbyText: item.nearby.join('\n'),
        thingsToDoText: item.thingsToDo.join('\n'),
        heroImageUrl: item.heroImage.url,
        heroImageAlt: item.heroImage.alt,
        status: item.status
      }),
      error: () => this.error.set('Could not load destination.')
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
      name: value.name,
      slug: value.slug,
      region: value.region,
      teaser: value.teaser,
      description: value.description,
      bestTime: value.bestTime,
      nearby: value.nearbyText.split('\n').map(x => x.trim()).filter(Boolean),
      thingsToDo: value.thingsToDoText.split('\n').map(x => x.trim()).filter(Boolean),
      heroImage: { url: value.heroImageUrl, alt: value.heroImageAlt || value.name },
      gallery: [],
      status: value.status
    };

    const id = this.route.snapshot.paramMap.get('id');
    const request = id
      ? this.api.update(id, payload)
      : this.api.create({ ...payload, customerId: '' });

    this.saving.set(true);
    this.apiError(request);
  }

  private apiError(request: ReturnType<DestinationApiService['create']>): void {
    request.subscribe({
      next: () => this.router.navigateByUrl('/admin/destinations'),
      error: error => {
        this.saving.set(false);
        this.error.set(error?.error?.message ?? 'Could not save destination.');
      }
    });
  }
}
