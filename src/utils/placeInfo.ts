import { formatPrice } from '@/components/common/PlaceCard';
import type { Place } from '@/types/place.types';

// 카카오에서 찾은 장소는 가격 · 영업시간 · 가까운 역을 모를 수 있음

/** 12000 → 12,000원. 모르면 가격 미확인 */
export const getPriceLabel = (price: number | null) => (price === null ? '가격 미확인' : `${formatPrice(price)}원`);

/** 성수역 · 도보 6분. 가까운 역을 모르면 null */
export const getStationLabel = ({ nearestStation }: Place, separator = ' ') =>
  nearestStation && `${nearestStation.name}${separator}도보 ${nearestStation.walkMinutes}분`;

// 예산이 두 사람 합산이라 비용도 두 사람으로 계산. 1인 비용으로 보여주려면 1로 바꿈
const PEOPLE = 2;

/** 가격을 아는 장소만 더한 2인 합계와, 가격을 모르는 장소 수 */
export const sumPrices = (places: Place[]) => ({
  total: PEOPLE * places.reduce((sum, { price }) => sum + (price ?? 0), 0),
  unknownCount: places.filter(({ price }) => price === null).length,
});
