import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { addToCart, getCart, pinCartItem, removeFromCart, reorderCart, saveCartSettings } from '@/api/cartService';
import { toCart } from '@/types/cart.mappers';
import type { CartResponse, CartSettings } from '@/types/cart.types';

const CART_KEY = ['cart'];

/** 장바구니 (내 코스에 담은 장소) */
export const useCart = () => useQuery({ queryKey: CART_KEY, queryFn: getCart, select: toCart });

/**
 * 장바구니를 바꾸는 요청의 공통 처리
 * preview를 넘기면 응답을 기다리지 않고 화면부터 바꿈. 실패하면 서버 값으로 되돌림
 */
function useCartMutation<T>(
  mutationFn: (variables: T) => Promise<CartResponse>,
  preview?: (cart: CartResponse, variables: T) => CartResponse,
) {
  const queryClient = useQueryClient();
  // 연달아 눌렀을 때 앞 요청의 응답이 뒤에 누른 것을 덮지 않도록 마지막 요청만 반영
  const isLast = () => queryClient.isMutating({ mutationKey: CART_KEY }) === 1;

  return useMutation({
    mutationKey: CART_KEY,
    scope: { id: 'cart' }, // 누른 순서대로 하나씩 보냄
    mutationFn,
    onMutate: async (variables) => {
      await queryClient.cancelQueries({ queryKey: CART_KEY });
      if (preview) {
        queryClient.setQueryData<CartResponse>(CART_KEY, (cart) => cart && preview(cart, variables));
      }
    },
    onSuccess: (cart) => {
      if (isLast()) queryClient.setQueryData(CART_KEY, cart);
    },
    onError: () => {
      if (isLast()) queryClient.invalidateQueries({ queryKey: CART_KEY });
    },
  });
}

/** 담기 */
export const useAddToCart = () => useCartMutation(addToCart);

/** 빼기 */
export const useRemoveFromCart = () =>
  useCartMutation(removeFromCart, (cart, placeId) => ({
    ...cart,
    items: cart.items.filter((item) => item.placeId !== placeId),
  }));

/** 필수로 고정 · 해제 */
export const usePinCartItem = () =>
  useCartMutation(
    ({ placeId, pinned }: { placeId: string; pinned: boolean }) => pinCartItem(placeId, pinned),
    (cart, { placeId, pinned }) => ({
      ...cart,
      items: cart.items.map((item) => (item.placeId === placeId ? { ...item, pinned } : item)),
    }),
  );

/** 순서 바꾸기. 담은 장소 전체의 id를 원하는 순서로 넘김 */
export const useReorderCart = () =>
  useCartMutation(reorderCart, (cart, placeIds) => ({
    ...cart,
    items: [...cart.items].sort((a, b) => placeIds.indexOf(a.placeId) - placeIds.indexOf(b.placeId)),
  }));

/** 코스 설정 저장. 바꿀 값만 넘기면 나머지는 지금 값을 그대로 보냄 */
export function useSaveCartSettings() {
  const queryClient = useQueryClient();
  return useCartMutation(
    async (changes: Partial<CartSettings>) => {
      const { settings } = queryClient.getQueryData<CartResponse>(CART_KEY) ?? (await getCart());
      return saveCartSettings({ ...settings, ...changes });
    },
    (cart, changes) => ({ ...cart, settings: { ...cart.settings, ...changes } }),
  );
}
