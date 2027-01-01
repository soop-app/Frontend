import type { Transport } from '@/components/common';

import type { Place, PlaceResponse } from './place.types';

/** 코스 설정. 예산은 두 사람 합산 (원) */
export type CartSettings = {
  /** 출발 위치. 안 정했으면 null */
  start: { name: string; lat: number; lng: number } | null;
  transport: Transport;
  /** 하한 · 상한을 안 정했으면 null */
  budgetMin: number | null;
  budgetMax: number | null;
};

/** 화면에서 쓰는 장바구니 (내 코스에 담은 장소) */
export type Cart = {
  /** 배열 순서 = 방문 순서 */
  items: { place: Place; /** 필수로 고정 */ pinned: boolean }[];
  /** 담을 수 있는 최대 장소 수 */
  max: number;
  settings: CartSettings;
};

/** 서버 응답. 담기 · 빼기 · 고정 · 순서 · 설정이 모두 바뀐 장바구니 전체를 돌려줌. 화면에서 쓰는 값만 적음 */
export type CartResponse = {
  items: {
    placeId: string;
    pinned: boolean;
    /** 소개 · 영업시간 등은 없음. 필요하면 장소 상세를 부를 것 */
    place: Omit<PlaceResponse, 'description' | 'isIndoor' | 'hoursOnDate' | 'hoursVerified' | 'matchPercent'>;
  }[];
  max: number;
  settings: CartSettings;
};
