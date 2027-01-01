import { api } from '@/lib/api';
import type { OptimizeParams, OptimizeResponse } from '@/types/course.types';
import type {
  SaveCourseParams,
  SavedCourseDetailResponse,
  SavedCoursesResponse,
} from '@/types/savedCourse.types';

const savedUrl = (id: string) => `/api/courses/${encodeURIComponent(id)}`;

/** 장바구니의 장소로 최적 경로를 계산. 시간 안에 갈 수 있는 곳이 없으면 COURSE_NOT_POSSIBLE(409) */
export const optimizeCourse = (params: OptimizeParams) =>
  api.post<OptimizeResponse>('/api/courses/optimize', params).then(({ data }) => data);

/** 코스 저장. 같은 draftId를 또 보내도 하나만 저장됨. 계산한 지 1시간이 지나면 DRAFT_NOT_FOUND(404) */
export const saveCourse = (params: SaveCourseParams) =>
  api.post<SavedCourseDetailResponse>('/api/courses', params).then(({ data }) => data);

/** 저장한 코스 (최근순). limit을 안 보내면 전부 */
export const getSavedCourses = (limit?: number) =>
  api.get<SavedCoursesResponse>('/api/courses', { params: { limit } }).then(({ data }) => data);

export const getSavedCourse = (id: string) =>
  api.get<SavedCourseDetailResponse>(savedUrl(id)).then(({ data }) => data);

export const deleteSavedCourse = (id: string) => api.delete(savedUrl(id));
