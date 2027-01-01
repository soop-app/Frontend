import * as Linking from 'expo-linking';

import type { Place } from '@/types/place.types';

/** 카카오맵 주소 열기 (앱이 있으면 앱, 없으면 브라우저) */
export const openMapUrl = (url: string) => Linking.openURL(url).catch(() => {});

/** 카카오맵에서 장소 보기. 지도 주소를 모르면 이름으로 검색 */
export const openMap = ({ name, mapUrl }: Place) =>
  openMapUrl(mapUrl ?? `https://map.kakao.com/link/search/${encodeURIComponent(name)}`);
