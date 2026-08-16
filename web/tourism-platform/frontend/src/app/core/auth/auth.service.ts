import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { catchError, Observable, of, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AuthUser, LoginRequest, LoginResponse } from '../../shared/models/api.models';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly accessToken = signal<string | null>(null);
  readonly user = signal<AuthUser | null>(null);

  login(request: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(
      `${environment.apiBaseUrl}/auth/login`,
      request,
      { withCredentials: true }
    ).pipe(
      tap(response => {
        this.accessToken.set(response.accessToken);
        this.user.set(response.user);
      })
    );
  }

  refresh(): Observable<LoginResponse | null> {
    return this.http.post<LoginResponse>(
      `${environment.apiBaseUrl}/auth/refresh`,
      {},
      { withCredentials: true }
    ).pipe(
      tap(response => {
        this.accessToken.set(response.accessToken);
        this.user.set(response.user);
      }),
      catchError(() => {
        this.clear();
        return of(null);
      })
    );
  }

  me(): Observable<AuthUser> {
    return this.http.get<AuthUser>(
      `${environment.apiBaseUrl}/auth/me`,
      { withCredentials: true }
    ).pipe(tap(user => this.user.set(user)));
  }

  logout(): Observable<void> {
    return this.http.post<void>(
      `${environment.apiBaseUrl}/auth/logout`,
      {},
      { withCredentials: true }
    ).pipe(tap(() => this.clear()));
  }

  getToken(): string | null {
    return this.accessToken();
  }

  isAuthenticated(): boolean {
    return this.user() !== null && this.accessToken() !== null;
  }

  setSession(response: LoginResponse): void {
    this.accessToken.set(response.accessToken);
    this.user.set(response.user);
  }

  clear(): void {
    this.accessToken.set(null);
    this.user.set(null);
  }
}
