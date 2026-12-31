import { api } from '@/lib/api';
import type { User } from '@/types/user.types';

/** 내 회원 정보. 로그인해야 쓸 수 있음 */
export const getMe = () => api.get<User>('/api/me').then(({ data }) => data);

/** 이 기기만 로그아웃 */
export const logout = () => api.post('/api/auth/logout');
