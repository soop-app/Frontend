import { skipToken, useQuery } from '@tanstack/react-query';

import { searchLocations } from '@/api/locationService';

/** 출발 위치 검색. 검색어가 null이면 부르지 않음. 글자를 칠 때마다가 아니라 입력을 마쳤을 때 넘길 것 */
export const useSearchLocations = (q: string | null) =>
  useQuery({
    queryKey: ['locations', q],
    queryFn: q ? () => searchLocations(q) : skipToken,
    staleTime: 10 * 60 * 1000,
  });
