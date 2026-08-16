import { Component, inject, signal } from '@angular/core';
import {
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TourApiService } from '../../../core/services/tour-api.service';
import { TourSeason, TourType } from '../../../shared/models/api.models';
import { MediaUploadComponent } from '../../../shared/components/media-upload.component';

type SeasonFormGroup = FormGroup<{
  name: FormControl<string>;
  startDate: FormControl<string>;
  endDate: FormControl<string>;
  pricePerPerson: FormControl<number>;
  currency: FormControl<string>;
  minPax: FormControl<number>;
  maxPax: FormControl<number>;
  status: FormControl<'ACTIVE' | 'INACTIVE'>;
}>;

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, MediaUploadComponent],
  templateUrl: './admin-tour-editor.component.html'
})
export class AdminTourEditorComponent {
  private readonly fb = inject(FormBuilder);
  private readonly api = inject(TourApiService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly saving = signal(false);
  readonly error = signal('');
  readonly editing = signal(false);

  readonly types: TourType[] = [
    'Adventure', 'Cultural', 'Beach', 'Wildlife',
    'Family', 'Honeymoon', 'Luxury', 'Wellness', 'Custom'
  ];

  readonly form = this.fb.nonNullable.group({
    title: ['', Validators.required],
    slug: ['', Validators.required],
    summary: ['', [Validators.required, Validators.maxLength(500)]],
    description: ['', Validators.required],
    durationDays: [1, [Validators.required, Validators.min(1)]],
    tourType: this.fb.nonNullable.control<TourType>('Cultural', Validators.required),
    featured: [false],
    status: this.fb.nonNullable.control<'DRAFT' | 'PUBLISHED'>('DRAFT'),
    heroImageUrl: [''],
    heroImageAlt: [''],
    inclusionsText: [''],
    exclusionsText: [''],
    seasons: this.fb.array<SeasonFormGroup>([])
  });

  get seasons(): FormArray<SeasonFormGroup> {
    return this.form.controls.seasons;
  }

  constructor() {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      this.addSeason();
      return;
    }

    this.editing.set(true);
    this.api.adminGet(id).subscribe({
      next: tour => {
        this.form.patchValue({
          title: tour.title,
          slug: tour.slug,
          summary: tour.summary,
          description: tour.description,
          durationDays: tour.durationDays,
          tourType: tour.tourType,
          featured: tour.featured,
          status: tour.status,
          heroImageUrl: tour.heroImage.url,
          heroImageAlt: tour.heroImage.alt,
          inclusionsText: tour.inclusions.join('\n'),
          exclusionsText: tour.exclusions.join('\n')
        });

        tour.seasons.forEach(season => this.addSeason(season));
      },
      error: () => this.error.set('Could not load the tour.')
    });
  }

  addSeason(seed?: Partial<TourSeason>): void {
    const group: SeasonFormGroup = this.fb.nonNullable.group({
      name: [seed?.name ?? '', Validators.required],
      startDate: [seed?.startDate?.slice(0, 10) ?? '', Validators.required],
      endDate: [seed?.endDate?.slice(0, 10) ?? '', Validators.required],
      pricePerPerson: [seed?.pricePerPerson ?? 0, [Validators.required, Validators.min(0)]],
      currency: [seed?.currency ?? 'USD', Validators.required],
      minPax: [seed?.minPax ?? 1, [Validators.required, Validators.min(1)]],
      maxPax: [seed?.maxPax ?? 10, [Validators.required, Validators.min(1)]],
      status: this.fb.nonNullable.control<'ACTIVE' | 'INACTIVE'>(
        seed?.status ?? 'ACTIVE',
        Validators.required
      )
    });

    this.seasons.push(group);
  }

  onHeroUploaded(asset: { url: string; alt: string }): void {
    this.form.patchValue({
      heroImageUrl: asset.url,
      heroImageAlt: asset.alt
    });
  }

  removeSeason(index: number): void {
    this.seasons.removeAt(index);
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const id = this.route.snapshot.paramMap.get('id');
    const value = this.form.getRawValue();

    const payload = {
      title: value.title,
      slug: value.slug,
      summary: value.summary,
      description: value.description,
      durationDays: value.durationDays,
      tourType: value.tourType,
      featured: value.featured,
      status: value.status,
      heroImage: {
        url: value.heroImageUrl,
        alt: value.heroImageAlt || value.title
      },
      gallery: [],
      itinerary: [],
      inclusions: value.inclusionsText.split('\n').map(x => x.trim()).filter(Boolean),
      exclusions: value.exclusionsText.split('\n').map(x => x.trim()).filter(Boolean),
      seasons: value.seasons
    };

    this.saving.set(true);
    this.error.set('');

    const request = id
      ? this.api.update(id, payload)
      : this.api.create({ ...payload, customerId: '' });

    request.subscribe({
      next: () => this.router.navigateByUrl('/admin/tours'),
      error: error => {
        this.saving.set(false);
        this.error.set(error?.error?.message ?? 'Could not save the tour.');
      }
    });
  }
}
