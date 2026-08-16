import { HttpClient, HttpEvent, HttpEventType } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { environment } from '../../../environments/environment';
import { MediaAsset } from '../../shared/models/api.models';

@Injectable({ providedIn: 'root' })
export class MediaApiService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiBaseUrl}/media`;

  upload(file: File): Observable<HttpEvent<MediaAsset>> {
    const form = new FormData();
    form.append('file', file);

    return this.http.post<MediaAsset>(
      `${this.base}/upload`,
      form,
      { observe: 'events', reportProgress: true }
    );
  }

  uploadResult(file: File): Observable<MediaAsset> {
    return this.upload(file).pipe(
      map(event => {
        if (event.type === HttpEventType.Response) {
          return event.body as MediaAsset;
        }
        throw new Error('Upload in progress');
      })
    );
  }
}
