import { QueryClient } from '@tanstack/react-query';

import { ApiError } from './api';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // 값이 틀렸다는 응답(4xx)은 다시 보내도 똑같으니, 연결 실패 · 서버 오류만 한 번 더 시도
      retry: (failureCount, error) =>
        failureCount < 1 && !(error instanceof ApiError && error.status && error.status < 500),
    },
  },
});
