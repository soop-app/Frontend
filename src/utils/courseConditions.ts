import type { CourseConditions } from '@/types/course.types';

import { formatTime } from './formatTime';

/** 데이트 조건 → 장소 탐색 화면(/places)에 넘기는 값 */
export const toPlacesParams = ({ region, date, start, end, budget, transport }: CourseConditions) => ({
  region,
  date,
  startTime: formatTime(start),
  endTime: formatTime(end),
  budget,
  transport,
});
