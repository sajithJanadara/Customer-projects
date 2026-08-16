import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Tour } from '../../models/models';
import { PageResponse, TourEntity } from '../../shared/models/api.models';

@Injectable({ providedIn: 'root' })
export class TourApiService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiBaseUrl}/tours`;

  listPublic(params?: { page?: number; limit?: number; type?: string; search?: string }): Observable<PageResponse<TourEntity>> {
    let httpParams = new HttpParams();
    for (const [key, value] of Object.entries(params ?? {})) {
      if (value !== undefined && value !== '') httpParams = httpParams.set(key, String(value));
    }
    return this.http.get<PageResponse<TourEntity>>(this.base, { params: httpParams });
  }

  getPublic(slug: string): Observable<TourEntity> {
    return this.http.get<TourEntity>(`${this.base}/${encodeURIComponent(slug)}`);
  }

  adminList(params?: { page?: number; limit?: number; status?: string; search?: string }): Observable<PageResponse<TourEntity>> {
    let httpParams = new HttpParams();
    for (const [key, value] of Object.entries(params ?? {})) {
      if (value !== undefined && value !== '') httpParams = httpParams.set(key, String(value));
    }
    return this.http.get<PageResponse<TourEntity>>(`${this.base}/admin`, { params: httpParams });
  }

  adminGet(id: string): Observable<TourEntity> {
    return this.http.get<TourEntity>(`${this.base}/admin/${id}`);
  }

  create(payload: Partial<TourEntity>): Observable<TourEntity> {
    return this.http.post<TourEntity>(`${this.base}/admin`, payload);
  }

  update(id: string, payload: Partial<TourEntity>): Observable<TourEntity> {
    return this.http.put<TourEntity>(`${this.base}/admin/${id}`, payload);
  }

  remove(id: string): Observable<void> {
    return this.http.delete<void>(`${this.base}/admin/${id}`);
  }

  toViewModel(tour: TourEntity): Tour {
    const activeSeason = tour.seasons.find(s => s.status === 'ACTIVE') ?? tour.seasons[0];
    return {
      slug: tour.slug,
      title: tour.title,
      type: tour.tourType as Tour['type'],
      duration: `${tour.durationDays} days`,
      days: tour.durationDays,
      price: activeSeason?.pricePerPerson ?? 0,
      image: tour.heroImage.url,
      summary: tour.summary,
      highlights: tour.inclusions.slice(0, 4),
      itinerary: tour.itinerary.map(day => ({
        day: String(day.day),
        title: day.title,
        description: day.description
      })),
      includes: tour.inclusions,
      excludes: tour.exclusions
    };
  }

  mapPage(response: PageResponse<TourEntity>): PageResponse<Tour> {
    return { ...response, items: response.items.map(t => this.toViewModel(t)) };
  }
}
