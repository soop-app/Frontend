import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { getMe, logout } from '@/api/authService';
import { useAuthStore } from '@/store/authStore';

/** 내 회원 정보. 로그인 전이면 부르지 않음 */
export function useMe() {
  const token = useAuthStore((state) => state.token);
  return useQuery({ queryKey: ['me'], queryFn: getMe, enabled: token !== null });
}

/** 로그아웃 */
export function useLogout() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      if (useAuthStore.getState().token) await logout();
    },
    // 서버에 닿지 못해도 이 기기에서는 로그아웃. 다른 사람의 데이터가 남지 않게 받아 둔 것도 비움
    onSettled: () => {
      useAuthStore.getState().setToken(null);
      queryClient.clear();
    },
  });
}
