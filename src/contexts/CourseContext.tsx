import { createContext, use, useState, type ReactNode } from 'react';

import { SAMPLE_CONDITIONS } from '@/mocks/course';
import type { CourseConditions } from '@/types/course.types';

type Course = {
  conditions: CourseConditions;
  setConditions: (conditions: CourseConditions) => void;
};

const CourseContext = createContext<Course | null>(null);

// 홈(02)에서 고른 데이트 조건. 담은 장소와 코스 설정은 서버에 있음 (useCart)
// TODO: 조건을 store로 옮기고 삭제
export function CourseProvider({ children }: { children: ReactNode }) {
  const [conditions, setConditions] = useState(SAMPLE_CONDITIONS);

  return <CourseContext value={{ conditions, setConditions }}>{children}</CourseContext>;
}

export function useCourse() {
  const course = use(CourseContext);
  if (!course) throw new Error('useCourse는 CourseProvider 안에서만 쓸 수 있어요');
  return course;
}
