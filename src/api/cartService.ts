import { api } from '@/lib/api';
import type { CartResponse, CartSettings } from '@/types/cart.types';

const itemUrl = (placeId: string) => `/api/cart/items/${encodeURIComponent(placeId)}`;

export const getCart = () => api.get<CartResponse>('/api/cart').then(({ data }) => data);

/** 담기. 이미 가득 찼으면 CART_FULL(409) */
export const addToCart = (placeId: string) =>
  api.post<CartResponse>('/api/cart/items', { placeId }).then(({ data }) => data);

export const removeFromCart = (placeId: string) => api.delete<CartResponse>(itemUrl(placeId)).then(({ data }) => data);

export const pinCartItem = (placeId: string, pinned: boolean) =>
  api.patch<CartResponse>(itemUrl(placeId), { pinned }).then(({ data }) => data);

/** 담은 장소 전체를 원하는 순서로 보냄 */
export const reorderCart = (placeIds: string[]) =>
  api.put<CartResponse>('/api/cart/order', { placeIds }).then(({ data }) => data);

/** 네 값을 매번 모두 보냄 */
export const saveCartSettings = (settings: CartSettings) =>
  api.put<CartResponse>('/api/cart/settings', settings).then(({ data }) => data);
