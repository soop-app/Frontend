/** 로그인한 회원. 이름 · 이메일은 사용자가 동의했을 때만 있음 */
export type User = {
  id: string;
  provider: 'kakao' | 'google' | 'apple';
  nickname: string | null;
  email: string | null;
  createdAt: string;
};
