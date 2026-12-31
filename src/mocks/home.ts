import type { ImageProps } from 'expo-image';

// 서버 연결 전까지 쓰는 홈 화면 예시 데이터 (피그마 02-1과 같은 내용)
// TODO: API 연결 후 삭제

export const USER = { name: '보라', englishName: 'BORA' };

export type RecommendedPlace = {
  id: string;
  /** 사진 주소. 없으면 회색 빈 칸 */
  image?: ImageProps['source'];
  /** 사진 위 배지 (예: 취향 98%, 카페) */
  badge: string;
  name: string;
  /** 가까운 역에서의 거리. 모르면 null */
  distance: string | null;
  /** 1인 가격 (원). 모르면 null */
  price: number | null;
};

export const RECOMMENDED_PLACES: RecommendedPlace[] = [
  {
    id: 'object-seongsu',
    badge: '취향 98%',
    name: '오브젝트 성수',
    distance: '성수역 · 도보 6분',
    price: 12000,
  },
  {
    id: 'cafe-poze',
    badge: '카페',
    name: '카페 포제',
    distance: '성수역 · 도보 8분',
    price: 7500,
  },
];

export const RECENT_COURSE = { title: '봄날의 성수 데이트', summary: '성수동 · 장소 3곳' };
