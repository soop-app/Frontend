import * as Linking from 'expo-linking';

import type { Place } from '@/types/place.types';

/** 카카오맵에서 장소 보기 (앱이 있으면 앱, 없으면 브라우저). 지도 주소를 모르면 이름으로 검색 */
export function openMap({ name, mapUrl }: Place) {
  const url = mapUrl ?? `https://map.kakao.com/link/search/${encodeURIComponent(name)}`;
  Linking.openURL(url).catch(() => {});
}
