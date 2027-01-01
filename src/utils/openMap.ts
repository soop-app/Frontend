import * as Linking from 'expo-linking';

import type { Place } from '@/types/place.types';

/** 카카오맵에서 장소 이름으로 검색 (앱이 있으면 앱, 없으면 브라우저) */
export function openMap(place: Place) {
  const query = encodeURIComponent(`${place.region} ${place.name}`);
  Linking.openURL(`https://map.kakao.com/link/search/${query}`).catch(() => {});
}
