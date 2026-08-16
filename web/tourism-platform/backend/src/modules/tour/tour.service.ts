import { AppError } from '../../shared/errors/AppError.js';
import { paginate } from '../../shared/utils/pagination.js';
import { serialize, serializeMany } from '../../shared/utils/serialize.js';
import { TourModel } from './tour.model.js';
import type { CreateTourInput } from './tour.schemas.js';

function validateSeasons(seasons: CreateTourInput['seasons']): void {
  const ordered = [...seasons].sort((a, b) => a.startDate.getTime() - b.startDate.getTime());

  for (let i = 0; i < ordered.length; i++) {
    const current = ordered[i];
    if (current.endDate < current.startDate) {
      throw new AppError('INVALID_SEASON_RANGE', 'Season end date must be on or after start date.');
    }
    if (current.minPax > current.maxPax) {
      throw new AppError('INVALID_PAX_RANGE', 'Season minPax cannot exceed maxPax.');
    }
    const next = ordered[i + 1];
    if (next && current.endDate >= next.startDate) {
      throw new AppError('OVERLAPPING_SEASONS', 'Tour seasons must not overlap.');
    }
  }
}

function filterForCustomer(customerId: string, query: Record<string, unknown>, publicOnly = false) {
  const filter: Record<string, unknown> = { customerId };
  if (publicOnly) filter.status = 'PUBLISHED';
  else if (query.status) filter.status = query.status;
  if (query.type) filter.tourType = query.type;
  if (query.search) {
    const escaped = String(query.search).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    filter.$or = [{ title: new RegExp(escaped, 'i') }, { summary: new RegExp(escaped, 'i') }];
  }
  return filter;
}

export async function listTours(customerId: string, query: Record<string, unknown>, publicOnly: boolean) {
  const page = await paginate(TourModel, filterForCustomer(customerId, query, publicOnly), query);
  return { ...page, items: serializeMany(page.items as unknown as Record<string, unknown>[]) };
}

export async function getTour(customerId: string, slug: string) {
  const tour = await TourModel.findOne({ customerId, slug, status: 'PUBLISHED' }).lean();
  if (!tour) throw new AppError('TOUR_NOT_FOUND', 'Tour was not found.', 404);
  return serialize(tour as unknown as Record<string, unknown>);
}

export async function adminGetTour(customerId: string, id: string) {
  const tour = await TourModel.findOne({ _id: id, customerId }).lean();
  if (!tour) throw new AppError('TOUR_NOT_FOUND', 'Tour was not found.', 404);
  return serialize(tour as unknown as Record<string, unknown>);
}

export async function createTour(customerId: string, input: CreateTourInput) {
  validateSeasons(input.seasons);
  const tour = await TourModel.create({ ...input, customerId });
  return serialize(tour.toObject() as unknown as Record<string, unknown>);
}

export async function updateTour(customerId: string, id: string, input: CreateTourInput) {
  validateSeasons(input.seasons);
  const tour = await TourModel.findOneAndUpdate(
    { _id: id, customerId },
    { ...input, customerId },
    { new: true, runValidators: true }
  ).lean();

  if (!tour) throw new AppError('TOUR_NOT_FOUND', 'Tour was not found.', 404);
  return serialize(tour as unknown as Record<string, unknown>);
}

export async function deleteTour(customerId: string, id: string) {
  const result = await TourModel.deleteOne({ _id: id, customerId });
  if (!result.deletedCount) throw new AppError('TOUR_NOT_FOUND', 'Tour was not found.', 404);
}
