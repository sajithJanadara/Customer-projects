import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../../../core/auth/auth.service';

@Component({
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './admin-layout.component.html'
})
export class AdminLayoutComponent {
  readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  readonly open = signal(false);

  readonly links = [
    { label: 'Dashboard', path: '/admin', exact: true },
    { label: 'Tours', path: '/admin/tours' },
    { label: 'Destinations', path: '/admin/destinations' },
    { label: 'Blog', path: '/admin/blog' },
    { label: 'Enquiries', path: '/admin/enquiries' },
    { label: 'Media', path: '/admin/media' }
  ];

  logout(): void {
    this.auth.logout().subscribe({
      next: () => this.router.navigateByUrl('/admin/login'),
      error: () => this.router.navigateByUrl('/admin/login')
    });
  }
}
