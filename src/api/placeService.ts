import { api } from '@/lib/api';
import type {
  PlaceResponse,
  PlaceSearchParams,
  RecommendedResponse,
  RegionsResponse,
  SearchResponse,
} from '@/types/place.types';

/** 홈의 데이트 지역 */
export const getRegions = () => api.get<RegionsResponse>('/api/regions').then(({ data }) => data.regions);

/** 취향에 맞는 순서로 정렬된 장소. date를 보내면 그날 영업시간도 옴 */
export const getRecommendedPlaces = (params: { date: string; limit: number }) =>
  api.get<RecommendedResponse>('/api/places/recommended', { params }).then(({ data }) => data.places);

/** 장소 검색. 한 번에 카카오를 여러 번 부르므로 검색 버튼을 눌렀을 때만 부를 것 */
export const searchPlaces = (params: PlaceSearchParams) =>
  api.get<SearchResponse>('/api/places/search', { params }).then(({ data }) => data.places);

/** 장소 상세. 카카오 장소는 검색하고 30분이 지나면 PLACE_NOT_FOUND(404) */
export const getPlace = (id: string, date: string) =>
  api.get<PlaceResponse>(`/api/places/${encodeURIComponent(id)}`, { params: { date } }).then(({ data }) => data);
