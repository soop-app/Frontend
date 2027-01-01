import type { Course, CourseResponse } from './course.types';
import { toPlace } from './place.mappers';

/** 서버가 계산한 코스 → 화면에서 쓰는 코스 */
export const toCourse = ({
  date,
  transport,
  start,
  stops,
  directionsUrl,
  dropped,
  summary,
  warnings,
}: CourseResponse): Course => ({
  date,
  transport,
  departure: start.name,
  departAt: start.departAt,
  stops: stops.map(({ placeId, costPerPerson, arriveAt, waitMinutes, stayMinutes, travelFromPrevious, ...place }) => ({
    place: toPlace({
      ...place,
      id: placeId,
      pricePerPerson: costPerPerson,
      description: null,
      nearestStation: null,
      isIndoor: null,
      hoursOnDate: null,
      hoursVerified: false,
      matchPercent: null,
    }),
    arrival: arriveAt,
    waitMinutes,
    stayMinutes,
    moveMinutes: travelFromPrevious.minutes,
  })),
  totalMinutes: summary.totalMinutes,
  travelMinutes: summary.travelMinutes,
  cost: summary.costForTwo,
  unknownPriceCount: summary.unknownPriceCount,
  directionsUrl,
  notices: [...dropped.map(({ name, reason }) => `${name}: ${reason}`), ...warnings],
});
