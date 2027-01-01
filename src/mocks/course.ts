import type { CourseConditions, RouteStop } from '@/types/course.types';
import type { Place } from '@/types/place.types';

// 서버 연결 전까지 쓰는 내 코스 예시 데이터 (피그마 04-1 · 04-2와 같은 내용)
// TODO: API 연결 후 삭제

/** 홈에서 검색하기 전의 데이트 조건 */
export const SAMPLE_CONDITIONS: CourseConditions = {
  region: '성수동',
  date: '2026-11-14',
  start: 780,
  end: 1140,
  budget: '5~8만원',
  transport: 'walk',
};

export const SAMPLE_DEPARTURE = '성수역 3번 출구';
export const SAMPLE_PINNED_IDS = ['cafe-poze'];

const STAY_MINUTES: Record<string, number> = { 소품샵: 40, 카페: 70, 식당: 80 };

/** 최적 경로 API를 흉내 냄. 순서는 그대로 두고 출발 1시간 뒤부터 2시간 간격으로 방문 */
export const buildSampleRoute = (places: Place[], start: number): RouteStop[] =>
  places.map((place, index) => ({
    place,
    arrival: start + 60 + index * 120,
    stayMinutes: STAY_MINUTES[place.category] ?? 60,
    moveMinutes: index === 0 ? (place.nearestStation?.walkMinutes ?? 12) : 12,
  }));
