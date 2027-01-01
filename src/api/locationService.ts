import { api } from '@/lib/api';
import type { LocationsResponse } from '@/types/location.types';

/** 출발 위치 검색. 카카오 검색을 쓸 수 없으면 SEARCH_UNAVAILABLE(503) */
export const searchLocations = (q: string) =>
  api.get<LocationsResponse>('/api/locations/search', { params: { q } }).then(({ data }) => data.locations);
