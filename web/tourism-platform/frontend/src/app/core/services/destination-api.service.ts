import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Destination } from '../../models/models';
import { DestinationEntity, PageResponse } from '../../shared/models/api.models';

@Injectable({ providedIn: 'root' })
export class DestinationApiService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiBaseUrl}/destinations`;

  listPublic(params?: { page?: number; limit?: number; region?: string; search?: string }): Observable<PageResponse<DestinationEntity>> {
    let httpParams = new HttpParams();
    for (const [key, value] of Object.entries(params ?? {})) {
      if (value !== undefined && value !== '') httpParams = httpParams.set(key, String(value));
    }
    return this.http.get<PageResponse<DestinationEntity>>(this.base, { params: httpParams });
  }

  getPublic(slug: string): Observable<DestinationEntity> {
    return this.http.get<DestinationEntity>(`${this.base}/${encodeURIComponent(slug)}`);
  }

  adminList(params?: { page?: number; limit?: number; status?: string; search?: string }): Observable<PageResponse<DestinationEntity>> {
    let httpParams = new HttpParams();
    for (const [key, value] of Object.entries(params ?? {})) {
      if (value !== undefined && value !== '') httpParams = httpParams.set(key, String(value));
    }
    return this.http.get<PageResponse<DestinationEntity>>(`${this.base}/admin`, { params: httpParams });
  }

  adminGet(id: string): Observable<DestinationEntity> {
    return this.http.get<DestinationEntity>(`${this.base}/admin/${id}`);
  }

  create(payload: Partial<DestinationEntity>): Observable<DestinationEntity> {
    return this.http.post<DestinationEntity>(`${this.base}/admin`, payload);
  }

  update(id: string, payload: Partial<DestinationEntity>): Observable<DestinationEntity> {
    return this.http.put<DestinationEntity>(`${this.base}/admin/${id}`, payload);
  }

  remove(id: string): Observable<void> {
    return this.http.delete<void>(`${this.base}/admin/${id}`);
  }

  toViewModel(destination: DestinationEntity): Destination {
    return {
      slug: destination.slug,
      name: destination.name,
      region: destination.region as Destination['region'],
      teaser: destination.teaser,
      description: destination.description,
      image: destination.heroImage.url,
      gallery: destination.gallery.map(x => x.url),
      thingsToDo: destination.thingsToDo,
      bestTime: destination.bestTime,
      nearby: destination.nearby
    };
  }
}
