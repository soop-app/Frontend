import type { ReactNode } from 'react';

// 더 이상 쓰지 않음. 담은 장소는 useCart, 데이트 조건은 useConditionsStore로 옮김
// TODO: src/app/_layout.tsx에서 CourseProvider를 빼고 이 파일 삭제
export const CourseProvider = ({ children }: { children: ReactNode }) => children;
