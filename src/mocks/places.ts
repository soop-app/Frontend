import type { Place } from '@/types/place.types';

// 서버 연결 전까지 쓰는 장소 예시 데이터 (피그마 03-1 · 03-2와 같은 내용)
// TODO: API 연결 후 삭제

// 추천순
export const PLACES: Place[] = [
  {
    id: 'object-seongsu',
    region: '성수동',
    category: '소품샵',
    name: '오브젝트 성수',
    description: '감각적인 문구와 작은 선물을 천천히 둘러보는 셀렉트숍',
    nearestStation: { name: '성수역', walkMinutes: 6 },
    hours: '11:00 - 20:00',
    price: 12000,
    indoor: true,
    recommended: true,
  },
  {
    id: 'cafe-poze',
    region: '성수동',
    category: '카페',
    name: '카페 포제',
    description: '햇살 좋은 정원과 여유로운 좌석이 있는 성수의 대형 카페',
    nearestStation: { name: '성수역', walkMinutes: 8 },
    hours: '11:00 - 22:00',
    price: 7500,
    indoor: true,
  },
  {
    id: 'groundseesaw-seongsu',
    region: '성수동',
    category: '전시',
    name: '그라운드시소 성수',
    description: '사진과 미디어 아트를 함께 감상하기 좋은 몰입형 전시 공간',
    nearestStation: { name: '서울숲역', walkMinutes: 4 },
    hours: '10:00 - 19:00',
    price: 15000,
    indoor: true,
  },
  {
    id: 'mugeunbon',
    region: '성수동',
    category: '식당',
    name: '무근본',
    description: '따뜻한 조명 아래 제철 파스타를 즐기는 아늑한 다이닝',
    nearestStation: { name: '뚝섬역', walkMinutes: 5 },
    address: '서울 성동구 왕십리로4길 24',
    hours: '12:00 - 22:00',
    price: 24000,
    indoor: true,
  },
  // 카카오에서 찾은 장소처럼 가격 · 영업시간 등을 모르는 경우 확인용
  {
    id: 'sample-unknown',
    region: '홍대',
    category: '카페',
    name: '정보 없는 예시 카페',
    description: null,
    nearestStation: null,
    address: '서울 마포구',
    hours: null,
    price: null,
    indoor: null,
  },
];

/** 코스에 담아 둔 장소 */
export const ADDED_PLACE_IDS = ['object-seongsu', 'cafe-poze', 'mugeunbon'];
