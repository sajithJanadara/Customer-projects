export interface ApiEnvelope<T> {
  data: T;
  message?: string;
}

export interface ApiListResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
}
