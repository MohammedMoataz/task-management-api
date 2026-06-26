export const MAX_PAGE_LIMIT = 100;

export interface PaginatedResult<T> {
  data: T[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export function buildPaginationParams(filters: { page?: number; limit?: number }): {
  page: number;
  limit: number;
  skip: number;
} {
  const page = Math.max(1, filters.page || 1);
  const limit = Math.max(1, Math.min(MAX_PAGE_LIMIT, filters.limit || 10));
  const skip = (page - 1) * limit;
  return { page, limit, skip };
}

export function paginate<T>(
  items: T[],
  total: number,
  page: number,
  limit: number,
): PaginatedResult<T> {
  return {
    data: items,
    meta: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
}
