import type { FilterQuery, Model } from 'mongoose';

export interface Page<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
}

export function pagination(query: { page?: unknown; limit?: unknown }): { page: number; limit: number; skip: number } {
  const page = Math.max(1, Number(query.page ?? 1) || 1);
  const limit = Math.min(100, Math.max(1, Number(query.limit ?? 20) || 20));
  return { page, limit, skip: (page - 1) * limit };
}

export async function paginate<T>(
  model: Model<T>,
  filter: FilterQuery<T>,
  query: { page?: unknown; limit?: unknown },
  projection?: Record<string, 0 | 1>
): Promise<Page<T>> {
  const { page, limit, skip } = pagination(query);
  const [items, total] = await Promise.all([
    model.find(filter, projection).sort({ updatedAt: -1 }).skip(skip).limit(limit).lean(),
    model.countDocuments(filter)
  ]);
  return { items, total, page, limit };
}
