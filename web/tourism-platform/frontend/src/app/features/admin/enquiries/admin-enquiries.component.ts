import { Component, inject, signal } from '@angular/core';
import { EnquiryApiService } from '../../../core/services/enquiry-api.service';
import { EnquiryEntity, EnquiryStatus } from '../../../shared/models/api.models';
import { DatePipe } from '@angular/common';

@Component({
  standalone: true,
  imports: [DatePipe],
  templateUrl: './admin-enquiries.component.html'
})
export class AdminEnquiriesComponent {
  private readonly api = inject(EnquiryApiService);

  readonly items = signal<EnquiryEntity[]>([]);
  readonly statusOptions: EnquiryStatus[] = ['NEW', 'IN_PROGRESS', 'CONTACTED', 'CLOSED'];
  readonly error = signal('');

  constructor() { this.load(); }

  load(): void {
    this.api.adminList({ page: 1, limit: 100 }).subscribe({
      next: response => this.items.set(response.items),
      error: () => this.error.set('Could not load enquiries.')
    });
  }

  changeStatus(id: string, event: Event): void {
    const status = (event.target as HTMLSelectElement).value as EnquiryStatus;
    this.api.updateStatus(id, status).subscribe({
      next: updated => this.items.update(items =>
        items.map(item => item.id === id ? updated : item)
      ),
      error: () => this.error.set('Could not update enquiry status.')
    });
  }
}
