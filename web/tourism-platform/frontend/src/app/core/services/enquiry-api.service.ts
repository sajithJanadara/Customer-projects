import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { EnquiryEntity, EnquiryStatus, PageResponse } from '../../shared/models/api.models';

@Injectable({ providedIn: 'root' })
export class EnquiryApiService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiBaseUrl}/enquiries`;

  create(payload: Partial<EnquiryEntity>): Observable<EnquiryEntity> {
    return this.http.post<EnquiryEntity>(this.base, payload);
  }

  adminList(params?: { page?: number; limit?: number; status?: EnquiryStatus; search?: string }): Observable<PageResponse<EnquiryEntity>> {
    let httpParams = new HttpParams();
    for (const [key, value] of Object.entries(params ?? {})) {
      if (value !== undefined && value !== '') httpParams = httpParams.set(key, String(value));
    }
    return this.http.get<PageResponse<EnquiryEntity>>(`${this.base}/admin`, { params: httpParams });
  }

  updateStatus(id: string, status: EnquiryStatus): Observable<EnquiryEntity> {
    return this.http.patch<EnquiryEntity>(
      `${this.base}/admin/${id}/status`,
      { status }
    );
  }
}
