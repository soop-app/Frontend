import type { ImageProps } from 'expo-image';

export type Place = {
  id: string;
  /** 사진. 예시 데이터는 require한 파일, API 연결 후에는 사진 주소(https://…) 문자열을 그대로 넣으면 됨 */
  image: ImageProps['source'];
  /** 데이트 지역 (예: 성수동) */
  region: string;
  /** 분류 (예: 소품샵, 카페) */
  category: string;
  name: string;
  description: string;
  /** 가까운 역 (예: 성수역) */
  station: string;
  /** 역에서 걸어서 걸리는 시간 (분) */
  walkMinutes: number;
  /** 도로명 주소. 없으면 상세에서 주소 줄이 빠짐 */
  address?: string;
  /** 영업시간 (예: 11:00 - 20:00) */
  hours: string;
  /** 1인 가격 (원) */
  price: number;
  indoor: boolean;
  /** 사진 위 "취향 추천" 배지 */
  recommended?: boolean;
};
