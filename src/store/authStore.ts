import { create } from 'zustand';

import { storage } from '@/lib/storage';

const TOKEN_KEY = 'serverToken';
const GUEST_ID_KEY = 'guestId';

type Auth = {
  /** 로그인하고 받은 서버 토큰. 없으면 로그인 전 */
  token: string | null;
  /** 토큰을 저장. null이면 지움 (로그아웃 · 만료) */
  setToken: (token: string | null) => void;
};

export const useAuthStore = create<Auth>((set) => ({
  token: storage.get(TOKEN_KEY),
  setToken: (token) => {
    if (token) storage.set(TOKEN_KEY, token);
    else storage.remove(TOKEN_KEY);
    set({ token });
  },
}));

/**
 * 로그인 전에 서버가 사용자를 구분하는 임시 ID (X-User-Id 헤더). 처음 부를 때 만들어 저장
 * 로그인할 때 guestId로 함께 보내면 로그인 전 장바구니 · 취향이 계정으로 옮겨짐
 */
export function getGuestId() {
  let id = storage.get(GUEST_ID_KEY);
  if (!id) {
    // shortcut: Math.random은 예측 가능함. 배포 서버는 X-User-Id를 막으므로 개발용으로만 쓰임
    id = `guest-${Math.random().toString(36).slice(2)}${Math.random().toString(36).slice(2)}`;
    storage.set(GUEST_ID_KEY, id);
  }
  return id;
}
