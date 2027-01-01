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
  place: Place;
  /** 도착 시각 (자정부터 지난 분) */
  arrival: number;
  stayMinutes: number;
  /** 출발 위치 또는 앞 장소에서 오는 데 걸리는 시간 (분) */
  moveMinutes: number;
};
