import type { ImageProps } from 'expo-image';

/** 화면에서 쓰는 장소 */
export type Place = {
  /** 서버 장소는 db:1 또는 kakao:123 */
  id: string;
  /** 사진. 없으면 회색 빈 칸 */
  image?: ImageProps['source'];
  /** 카드에 보이는 분류 (예: 소품샵, 루프탑 카페) */
  category: string;
  /** 필터에 쓰는 큰 분류 (식당 · 카페 · 전시 · 영화 · 체험) */
  mainCategory: string;
  name: string;
  /** 한 줄 소개. 모르면 null */
  description: string | null;
  /** 가장 가까운 역 (예: 성수역)과 걸어서 걸리는 시간 (분). 모르면 null */
  nearestStation: { name: string; walkMinutes: number } | null;
  /** 도로명 주소. 없으면 상세에서 주소 줄이 빠짐 */
  address?: string;
  /** 고른 날짜의 영업시간 (예: 11:00 - 20:00, 쉬는 날). 모르면 null */
  hours: string | null;
  /** 1인 가격 (원). 모르면 null */
  price: number | null;
  /** 실내인지. 모르면 null */
  indoor: boolean | null;
  /** 취향 일치율 (%). 취향을 저장하지 않았거나 모르면 null */
  matchPercent: number | null;
  /** 카카오맵 주소. 없으면 이름으로 검색 */
  mapUrl?: string;
};

// 아래는 서버와 주고받는 모양

/** 장소 하나. 화면에서 쓰는 값만 적음 */
export type PlaceResponse = {
  id: string;
  name: string;
  /** 식당 · 카페 · 전시 · 영화 · 체험 */
  categoryLabel: string;
  /** 세부 분류 (예: 소품샵) */
  subCategory: string | null;
  description: string | null;
  imageUrl: string | null;
  address: string;
  nearestStation: { name: string; walkMinutes: number } | null;
  pricePerPerson: number | null;
  isIndoor: boolean | null;
  /** 쉬는 날이거나 영업시간을 모르면 null. 둘은 hoursVerified로 구분 */
  hoursOnDate: { open: string; close: string } | null;
  hoursVerified: boolean;
  matchPercent: number | null;
  mapUrl: string;
};

/** 문서에 없는 값을 보내면 400 */
export type PlaceSearchParams = {
  region: string;
  /** 검색어 */
  q?: string;
  /** YYYY-MM-DD */
  date: string;
  /** HH:mm. 둘을 함께 보내야 함 */
  startTime: string;
  endTime: string;
  transport: 'walk' | 'car';
  /** 최대 50 */
  limit: number;
};

export type RegionsResponse = { regions: { name: string; lat: number; lng: number }[] };
export type RecommendedResponse = { personalized: boolean; total: number; places: PlaceResponse[] };
export type SearchResponse = { total: number; places: PlaceResponse[]; warnings: string[] };
