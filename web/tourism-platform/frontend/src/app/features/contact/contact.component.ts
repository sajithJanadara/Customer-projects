import { Component, inject, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { EnquiryApiService } from '../../core/services/enquiry-api.service';
import { SectionHeadingComponent } from '../../shared/components/section-heading.component';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule, SectionHeadingComponent],
  templateUrl: './contact.component.html'
})
export class ContactComponent {
  private readonly api = inject(EnquiryApiService);

  readonly submitted = signal(false);
  readonly submitting = signal(false);
  readonly error = signal('');

  submit(form: NgForm): void {
    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }

    this.submitting.set(true);
    this.error.set('');

    const value = form.value;

    this.api.create({
      name: value.name,
      email: value.email,
      travelType: value.type,
      message: value.message
    }).subscribe({
      next: () => {
        this.submitting.set(false);
        this.submitted.set(true);
        form.resetForm();
      },
      error: error => {
        this.submitting.set(false);
        this.error.set(
          error?.error?.message ?? 'We could not send your enquiry. Please try again.'
        );
      }
    });
  }
}
