import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../auth/auth.service';

export const roleGuard = (roles: readonly ('ADMIN' | 'EDITOR')[]): CanActivateFn => () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const role = auth.user()?.role;

  return role && roles.includes(role)
    ? true
    : router.createUrlTree(['/admin']);
};
