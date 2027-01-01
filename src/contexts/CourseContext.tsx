import { createContext, use, useState, type ReactNode } from 'react';

import { SAMPLE_CONDITIONS, SAMPLE_DEPARTURE } from '@/mocks/course';
import type { CourseConditions } from '@/types/course.types';

type Course = {
  conditions: CourseConditions;
  setConditions: (conditions: CourseConditions) => void;
  departure: string;
  setDeparture: (departure: string) => void;
};

const CourseContext = createContext<Course | null>(null);

// 홈(02)에서 고른 데이트 조건과 출발 위치. 담은 장소는 서버에 있음 (useCart)
// TODO: 출발 위치는 코스 설정으로, 조건은 store로 옮기고 삭제
export function CourseProvider({ children }: { children: ReactNode }) {
  const [conditions, setConditions] = useState(SAMPLE_CONDITIONS);
  const [departure, setDeparture] = useState(SAMPLE_DEPARTURE);

  return (
    <CourseContext value={{ conditions, setConditions, departure, setDeparture }}>{children}</CourseContext>
  );
}

export function useCourse() {
  const course = use(CourseContext);
  if (!course) throw new Error('useCourse는 CourseProvider 안에서만 쓸 수 있어요');
  return course;
}
