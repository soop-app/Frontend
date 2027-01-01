import { create } from 'zustand';

import type { CourseConditions } from '@/types/course.types';

type ConditionsState = {
  /** 홈에서 마지막으로 검색한 데이트 조건. 앱을 켜고 아직 검색하지 않았으면 null */
  conditions: CourseConditions | null;
  setConditions: (conditions: CourseConditions) => void;
};

// 홈(02)에서 고르고 내 코스(04)에서 쓰는 데이트 조건
export const useConditionsStore = create<ConditionsState>((set) => ({
  conditions: null,
  setConditions: (conditions) => set({ conditions }),
}));
