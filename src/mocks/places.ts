import type { Place } from '@/types/place.types';

// 장바구니 API를 연결하기 전까지 내 코스에 들어 있는 예시 장소 (피그마 04-1과 같은 내용)
// TODO: 장바구니 API 연결 후 삭제

export const SAMPLE_COURSE_PLACES: Place[] = [
  {
    id: 'object-seongsu',
    category: '소품샵',
    mainCategory: '체험',
    name: '오브젝트 성수',
    description: '감각적인 문구와 작은 선물을 천천히 둘러보는 셀렉트숍',
    nearestStation: { name: '성수역', walkMinutes: 6 },
    hours: '11:00 - 20:00',
    price: 12000,
    indoor: true,
    matchPercent: null,
  },
  {
    id: 'cafe-poze',
    category: '카페',
    mainCategory: '카페',
    name: '카페 포제',
    description: '햇살 좋은 정원과 여유로운 좌석이 있는 성수의 대형 카페',
    nearestStation: { name: '성수역', walkMinutes: 8 },
    hours: '11:00 - 22:00',
    price: 7500,
    indoor: true,
    matchPercent: null,
  },
  {
    id: 'mugeunbon',
    category: '식당',
    mainCategory: '식당',
    name: '무근본',
    description: '따뜻한 조명 아래 제철 파스타를 즐기는 아늑한 다이닝',
    nearestStation: { name: '뚝섬역', walkMinutes: 5 },
    address: '서울 성동구 왕십리로4길 24',
    hours: '12:00 - 22:00',
    price: 24000,
    indoor: true,
    matchPercent: null,
  },
];
