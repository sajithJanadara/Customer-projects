import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { BlogPost } from '../../models/models';
import { BlogEntity, PageResponse } from '../../shared/models/api.models';

@Injectable({ providedIn: 'root' })
export class BlogApiService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiBaseUrl}/blog`;

  listPublic(params?: { page?: number; limit?: number; category?: string }): Observable<PageResponse<BlogEntity>> {
    let httpParams = new HttpParams();
    for (const [key, value] of Object.entries(params ?? {})) {
      if (value !== undefined && value !== '') httpParams = httpParams.set(key, String(value));
    }
    return this.http.get<PageResponse<BlogEntity>>(this.base, { params: httpParams });
  }

  getPublic(slug: string): Observable<BlogEntity> {
    return this.http.get<BlogEntity>(`${this.base}/${encodeURIComponent(slug)}`);
  }

  adminList(params?: { page?: number; limit?: number; status?: string }): Observable<PageResponse<BlogEntity>> {
    let httpParams = new HttpParams();
    for (const [key, value] of Object.entries(params ?? {})) {
      if (value !== undefined && value !== '') httpParams = httpParams.set(key, String(value));
    }
    return this.http.get<PageResponse<BlogEntity>>(`${this.base}/admin`, { params: httpParams });
  }

  adminGet(id: string): Observable<BlogEntity> {
    return this.http.get<BlogEntity>(`${this.base}/admin/${id}`);
  }

  create(payload: Partial<BlogEntity>): Observable<BlogEntity> {
    return this.http.post<BlogEntity>(`${this.base}/admin`, payload);
  }

  update(id: string, payload: Partial<BlogEntity>): Observable<BlogEntity> {
    return this.http.put<BlogEntity>(`${this.base}/admin/${id}`, payload);
  }

  remove(id: string): Observable<void> {
    return this.http.delete<void>(`${this.base}/admin/${id}`);
  }

  toViewModel(post: BlogEntity): BlogPost {
    return {
      slug: post.slug,
      title: post.title,
      category: post.category,
      date: post.publishedAt ?? post.createdAt,
      readTime: '5 min read',
      excerpt: post.excerpt,
      image: post.heroImage.url,
      content: post.content.split('\n').filter(Boolean)
    };
  }
}
