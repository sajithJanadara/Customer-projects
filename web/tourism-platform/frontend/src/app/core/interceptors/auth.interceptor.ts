import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, switchMap, throwError } from 'rxjs';
import { AuthService } from '../auth/auth.service';

let refreshing = false;

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  const token = auth.getToken();

  const request = token
    ? req.clone({
        setHeaders: { Authorization: `Bearer ${token}` },
        withCredentials: true
      })
    : req.clone({ withCredentials: true });

  return next(request).pipe(
    catchError((error: HttpErrorResponse) => {
      const isAuthEndpoint = req.url.includes('/auth/login')
        || req.url.includes('/auth/refresh');

      if (error.status !== 401 || isAuthEndpoint || refreshing) {
        return throwError(() => error);
      }

      refreshing = true;

      return auth.refresh().pipe(
        switchMap(response => {
          refreshing = false;

          if (!response) {
            return throwError(() => error);
          }

          return next(req.clone({
            setHeaders: {
              Authorization: `Bearer ${response.accessToken}`
            },
            withCredentials: true
          }));
        }),
        catchError(refreshError => {
          refreshing = false;
          auth.clear();
          return throwError(() => refreshError);
        })
      );
    })
  );
};
