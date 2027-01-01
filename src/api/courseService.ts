import { api } from '@/lib/api';
import type { OptimizeParams, OptimizeResponse } from '@/types/course.types';

/** 장바구니의 장소로 최적 경로를 계산. 시간 안에 갈 수 있는 곳이 없으면 COURSE_NOT_POSSIBLE(409) */
export const optimizeCourse = (params: OptimizeParams) =>
  api.post<OptimizeResponse>('/api/courses/optimize', params).then(({ data }) => data);
