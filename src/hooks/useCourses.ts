import { skipToken, useQuery } from '@tanstack/react-query';

import { optimizeCourse } from '@/api/courseService';
import { toCourse } from '@/types/course.mappers';
import type { OptimizeParams } from '@/types/course.types';

/**
 * 최적 경로. 조건이 null이면 계산하지 않음
 * 결과 화면을 열 때마다 새로 계산하고, 열려 있는 동안에는 refetch를 부를 때만 다시 계산
 */
export const useOptimizedCourse = (params: OptimizeParams | null) =>
  useQuery({
    queryKey: ['courses', 'optimized', params],
    queryFn: params ? () => optimizeCourse(params) : skipToken,
    staleTime: Infinity,
    gcTime: 0,
    select: toCourse,
  });
