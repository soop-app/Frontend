import { formatShortDate } from '@/utils/formatDate';

import type { SavedCourse, SavedCourseResponse } from './savedCourse.types';

/** 서버에서 받은 저장한 코스 → 목록 카드에 보이는 값 */
export const toSavedCourse = ({ id, title, region, date, placeCount }: SavedCourseResponse): SavedCourse => ({
  id,
  title,
  date: formatShortDate(date),
  summary: [region, `장소 ${placeCount}곳`].filter(Boolean).join(' · '),
});
