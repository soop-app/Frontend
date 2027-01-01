import type { Cart, CartResponse } from './cart.types';
import { toPlace } from './place.mappers';

/** 서버에서 받은 장바구니 → 화면에서 쓰는 장바구니 */
export const toCart = ({ items, max, settings }: CartResponse): Cart => ({
  items: items.map(({ place, pinned }) => ({
    place: toPlace({
      ...place,
      description: null,
      isIndoor: null,
      hoursOnDate: null,
      hoursVerified: false,
      matchPercent: null,
    }),
    pinned,
  })),
  max,
  settings,
});
