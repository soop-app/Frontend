import type { CourseResponse } from './course.types';

/** 목록 카드에 보이는 저장한 코스 */
export type SavedCourse = {
  id: string;
  title: string;
  /** 예: 11월 14일. 올해가 아니면 2025.04.19 */
  date: string;
  /** 예: 성수동 · 장소 3곳 */
  summary: string;
};

// 아래는 서버와 주고받는 모양

/** draftId는 최적 경로 응답의 값. 제목을 안 보내면 서버가 "지역 데이트"로 정함 */
export type SaveCourseParams = { draftId: string; region?: string };

export type SavedCourseResponse = {
  id: string;
  title: string;
  region: string | null;
  /** YYYY-MM-DD */
  date: string;
  placeCount: number;
};

export type SavedCoursesResponse = { total: number; courses: SavedCourseResponse[] };

/** course는 저장한 순간의 최적 경로 */
export type SavedCourseDetailResponse = SavedCourseResponse & { course: CourseResponse };
