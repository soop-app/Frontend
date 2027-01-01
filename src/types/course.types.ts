import type { Transport } from '@/components/common';

import type { Place } from './place.types';

/** 홈에서 고른 데이트 조건 */
export type CourseConditions = {
  region: string;
  /** YYYY-MM-DD */
  date: string;
  /** 자정부터 지난 분 (예: 오후 1시 = 780) */
  start: number;
  end: number;
  /** 예: 5~8만원 */
  budget: string;
  transport: Transport;
};

/** 완성된 코스의 방문 한 번 */
export type RouteStop = {
  /** 소개 · 영업시간 · 가까운 역은 비어 있음. 필요하면 장소 상세를 부를 것 */
  place: Place;
  /** 도착 시각 (예: 14:00) */
  arrival: string;
  /** 문을 열 때까지 기다리는 시간 (분) */
  waitMinutes: number;
  stayMinutes: number;
  /** 출발 위치 또는 앞 장소에서 오는 데 걸리는 시간 (분) */
  moveMinutes: number;
};

/** 화면에서 쓰는 완성된 코스 */
export type Course = {
  /** YYYY-MM-DD */
  date: string;
  transport: Transport;
  departure: string;
  /** 출발 시각 (예: 13:00) */
  departAt: string;
  stops: RouteStop[];
  /** 출발부터 마지막 장소를 나올 때까지 (분). 이동 · 대기 포함 */
  totalMinutes: number;
  travelMinutes: number;
  /** 가격을 아는 장소만 더한 2인 비용 (원) */
  cost: number;
  unknownPriceCount: number;
  /** 코스 전체를 카카오맵 길찾기로 여는 주소 */
  directionsUrl: string;
  /** 코스에 넣지 못한 장소와 그 이유, 알아둘 점 */
  notices: string[];
};

// 아래는 서버와 주고받는 모양

/** 출발 위치 · 이동 수단 · 예산은 저장된 코스 설정을 쓰므로 보내지 않음 */
export type OptimizeParams = {
  /** YYYY-MM-DD */
  date: string;
  /** HH:mm */
  startTime: string;
  endTime: string;
};

/** 서버가 계산한 코스. 화면에서 쓰는 값만 적음 */
export type CourseResponse = {
  date: string;
  transport: Transport;
  start: { name: string; departAt: string };
  stops: {
    placeId: string;
    name: string;
    categoryLabel: string;
    subCategory: string | null;
    imageUrl: string | null;
    address: string;
    arriveAt: string;
    waitMinutes: number;
    stayMinutes: number;
    costPerPerson: number | null;
    travelFromPrevious: { minutes: number };
    mapUrl: string;
  }[];
  directionsUrl: string;
  dropped: { placeId: string; name: string; reason: string }[];
  summary: { totalMinutes: number; travelMinutes: number; costForTwo: number; unknownPriceCount: number };
  warnings: string[];
};

/** draftId는 코스를 저장할 때 씀. 1시간 동안 유효 */
export type OptimizeResponse = CourseResponse & { draftId: string };
