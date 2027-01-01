import { skipToken, useQuery } from '@tanstack/react-query';

import { getPlace, getRecommendedPlaces, getRegions, searchPlaces } from '@/api/placeService';
import { toPlace } from '@/types/place.mappers';
import type { PlaceResponse, PlaceSearchParams } from '@/types/place.types';

const MINUTE = 60 * 1000;
// 서버가 카카오 장소를 30분 동안만 기억하므로, 그 전에 새로 받도록 여유를 둠
const PLACES_STALE_TIME = 20 * MINUTE;

const toPlaces = (places: PlaceResponse[]) => places.map(toPlace);

/** 홈의 데이트 지역 이름 */
export const useRegions = () =>
  useQuery({
    queryKey: ['regions'],
    queryFn: getRegions,
    staleTime: 60 * MINUTE,
    select: (regions) => regions.map(({ name }) => name),
  });

/** 취향 맞춤 장소 */
export const useRecommendedPlaces = (params: { date: string; limit: number }, enabled = true) =>
  useQuery({
    queryKey: ['places', 'recommended', params],
    queryFn: enabled ? () => getRecommendedPlaces(params) : skipToken,
    select: toPlaces,
  });

/** 장소 검색. 조건이 null이면 부르지 않음. 같은 조건은 다시 들어와도 받아 둔 결과를 씀 */
export const useSearchPlaces = (params: PlaceSearchParams | null) =>
  useQuery({
    queryKey: ['places', 'search', params],
    queryFn: params ? () => searchPlaces(params) : skipToken,
    staleTime: PLACES_STALE_TIME,
    select: toPlaces,
  });

/** 장소 상세. id가 없으면 부르지 않음 */
export const usePlace = (id: string | undefined, date: string) =>
  useQuery({
    queryKey: ['places', 'detail', id, date],
    queryFn: id ? () => getPlace(id, date) : skipToken,
    select: toPlace,
  });
