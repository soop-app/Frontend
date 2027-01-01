import { skipToken, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import {
  deleteSavedCourse,
  getSavedCourse,
  getSavedCourses,
  optimizeCourse,
  saveCourse,
} from '@/api/courseService';
import { toCourse } from '@/types/course.mappers';
import type { OptimizeParams } from '@/types/course.types';
import { toSavedCourse } from '@/types/savedCourse.mappers';

const SAVED_KEY = ['courses', 'saved'];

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
    select: (course) => ({ ...toCourse(course), draftId: course.draftId }),
  });

/** 저장한 코스 목록 (최근순)과 전체 개수. limit을 넘기면 그만큼만 받음 (total은 그대로 전체 개수) */
export const useSavedCourses = (limit?: number) =>
  useQuery({
    queryKey: [...SAVED_KEY, 'list', limit],
    queryFn: () => getSavedCourses(limit),
    select: ({ total, courses }) => ({ total, courses: courses.map(toSavedCourse) }),
  });

/** 저장한 코스 하나. id가 없으면 부르지 않음 */
export const useSavedCourse = (id: string | undefined) =>
  useQuery({
    queryKey: [...SAVED_KEY, 'detail', id],
    queryFn: id ? () => getSavedCourse(id) : skipToken,
    select: ({ region, course }) => ({ ...toCourse(course), region }),
  });

/** 코스 저장 */
export function useSaveCourse() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: saveCourse,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: SAVED_KEY }),
  });
}

/** 저장한 코스 삭제 */
export function useDeleteSavedCourse() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteSavedCourse,
    // 이미 지워진 코스여서 실패했을 때도 목록을 새로 받음
    onSettled: () => queryClient.invalidateQueries({ queryKey: [...SAVED_KEY, 'list'] }),
  });
}
