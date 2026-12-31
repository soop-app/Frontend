import axios, { isAxiosError } from 'axios';

import { getGuestId, useAuthStore } from '@/store/authStore';

/** 서버가 알려준 에러. code로 구분하고, message는 한글이라 화면에 그대로 보여줘도 됨 */
export class ApiError extends Error {
  constructor(
    /** 예: CART_FULL, PLACE_NOT_FOUND. 서버에 닿지 못했으면 NETWORK_ERROR */
    readonly code: string,
    message: string,
    /** HTTP 상태. 서버에 닿지 못했으면 없음 */
    readonly status?: number,
    /** INVALID_REQUEST(400)일 때만. 어느 값이 왜 틀렸는지 */
    readonly details?: { field: string; message: string }[],
  ) {
    super(message);
  }
}

// 서버 주소는 .env.local의 EXPO_PUBLIC_API_URL (.env.example 참고)
export const api = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:3000',
  timeout: 15000,
});

// 로그인했으면 서버 토큰, 아니면 임시 ID로 누구인지 알림
api.interceptors.request.use((config) => {
  const { token } = useAuthStore.getState();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  else config.headers['X-User-Id'] = getGuestId();
  return config;
});

api.interceptors.response.use(undefined, (error: unknown) => {
  if (!isAxiosError(error)) throw error;
  const body = error.response?.data?.error;
  if (!body?.code) {
    throw new ApiError('NETWORK_ERROR', '서버에 연결하지 못했어요. 잠시 후 다시 시도해 주세요.', error.response?.status);
  }
  // 토큰이 만료됐거나 틀리면 지움 → 로그인 전 상태로 돌아감
  if (body.code === 'INVALID_TOKEN') useAuthStore.getState().setToken(null);
  throw new ApiError(body.code, body.message, error.response?.status, body.details);
});
