import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { getTaste, saveTaste } from '@/api/tasteService';

const TASTE_KEY = ['taste'];

/** 저장한 취향 */
export const useTaste = () => useQuery({ queryKey: TASTE_KEY, queryFn: getTaste });

/** 취향 저장 */
export function useSaveTaste() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: saveTaste,
    onSuccess: (saved) => {
      // 취향이 바뀌면 장소의 취향 일치율 · 맞춤 추천도 달라지므로 받아 둔 데이터를 모두 새로 받음
      queryClient.setQueryData(TASTE_KEY, saved);
      queryClient.invalidateQueries();
    },
  });
}
