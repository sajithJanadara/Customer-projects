import { Component, inject, signal } from '@angular/core';
import { DashboardApiService, DashboardSummary } from '../../../core/services/dashboard-api.service';
import { EnquiryApiService } from '../../../core/services/enquiry-api.service';
import { EnquiryEntity } from '../../../shared/models/api.models';

@Component({
  standalone: true,
  templateUrl: './admin-dashboard.component.html'
})
export class AdminDashboardComponent {
  private readonly dashboard = inject(DashboardApiService);
  private readonly enquiriesApi = inject(EnquiryApiService);

  readonly summary = signal<DashboardSummary | null>(null);
  readonly enquiries = signal<EnquiryEntity[]>([]);
  readonly error = signal('');

  constructor() {
    this.dashboard.getSummary().subscribe({
      next: value => this.summary.set(value),
      error: () => this.error.set('Dashboard API is unavailable.')
    });

    this.enquiriesApi.adminList({ page: 1, limit: 5 }).subscribe({
      next: value => this.enquiries.set(value.items)
    });
  }
}
