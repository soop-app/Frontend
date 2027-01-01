import type { Place, PlaceResponse } from './place.types';

const MIDNIGHT = ['00:00', '24:00'];

const toHours = ({ hoursOnDate, hoursVerified }: PlaceResponse) => {
  if (!hoursOnDate) return hoursVerified ? '쉬는 날' : null;
  const { open, close } = hoursOnDate;
  return open === '00:00' && MIDNIGHT.includes(close) ? '24시간' : `${open} - ${close}`;
};

/** 서버에서 받은 장소 → 화면에서 쓰는 장소. 날짜를 보내서 받은 응답이어야 영업시간이 맞음 */
export const toPlace = (place: PlaceResponse): Place => ({
  id: place.id,
  image: place.imageUrl ?? undefined,
  category: place.subCategory ?? place.categoryLabel,
  mainCategory: place.categoryLabel,
  name: place.name,
  description: place.description,
  nearestStation: place.nearestStation,
  address: place.address || undefined,
  hours: toHours(place),
  price: place.pricePerPerson,
  indoor: place.isIndoor,
  matchPercent: place.matchPercent,
  mapUrl: place.mapUrl || undefined,
});
