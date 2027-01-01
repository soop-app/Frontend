import type { ImageProps } from 'expo-image';

export type Place = {
  id: string;
  /** 사진. API 연결 후 사진 주소(https://…) 문자열을 그대로 넣으면 됨. 없으면 회색 빈 칸 */
  image?: ImageProps['source'];
  /** 데이트 지역 (예: 성수동) */
  region: string;
  /** 분류 (예: 소품샵, 카페) */
  category: string;
  name: string;
  /** 한 줄 소개. 모르면 null */
  description: string | null;
  /** 가장 가까운 역 (예: 성수역)과 걸어서 걸리는 시간 (분). 모르면 null */
  nearestStation: { name: string; walkMinutes: number } | null;
  /** 도로명 주소. 없으면 상세에서 주소 줄이 빠짐 */
  address?: string;
  /** 영업시간 (예: 11:00 - 20:00). 모르면 null */
  hours: string | null;
  /** 1인 가격 (원). 모르면 null */
  price: number | null;
  /** 실내인지. 모르면 null */
  indoor: boolean | null;
  /** 사진 위 "취향 추천" 배지 */
  recommended?: boolean;
};
