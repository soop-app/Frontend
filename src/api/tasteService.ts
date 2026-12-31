import { api } from '@/lib/api';
import type { SavedTaste, Taste } from '@/types/taste.types';

export const getTaste = () => api.get<SavedTaste>('/api/me/taste').then(({ data }) => data);

/** 다섯 문항을 매번 모두 보냄 */
export const saveTaste = (taste: Taste) => api.put<SavedTaste>('/api/me/taste', taste).then(({ data }) => data);
