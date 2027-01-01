/** 출발 위치 검색 결과 한 곳. 데이트 장소가 아닌 역 · 건물도 나옴 */
export type LocationResult = { name: string; address: string; lat: number; lng: number };

export type LocationsResponse = { locations: LocationResult[] };
