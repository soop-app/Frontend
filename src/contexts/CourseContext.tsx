import { createContext, use, useState, type ReactNode } from 'react';

import { SAMPLE_CONDITIONS, SAMPLE_DEPARTURE, SAMPLE_PINNED_IDS } from '@/mocks/course';
import { ADDED_PLACE_IDS, PLACES } from '@/mocks/places';
import type { CourseConditions } from '@/types/course.types';
import type { Place } from '@/types/place.types';
import { toggleOption } from '@/utils/toggleOption';

/** 코스에 담을 수 있는 최대 장소 수 */
export const MAX_PLACES = 5;

type Course = {
  conditions: CourseConditions;
  setConditions: (conditions: CourseConditions) => void;
  departure: string;
  setDeparture: (departure: string) => void;
  /** 담은 장소. 배열 순서 = 방문 순서 */
  places: Place[];
  /** 담겨 있으면 빼고, 아니면 맨 뒤에 담음. 이미 최대 개수면 담지 않음 */
  togglePlace: (place: Place) => void;
  /** index의 장소를 한 칸 위(-1)나 아래(1)로 옮김 */
  movePlace: (index: number, step: -1 | 1) => void;
  /** 필수로 고정한 장소 */
  pinnedIds: string[];
  togglePin: (id: string) => void;
};

const CourseContext = createContext<Course | null>(null);

// 홈(02) · 장소 탐색(03) · 내 코스(04)가 함께 쓰는, 지금 만들고 있는 코스
// TODO: 내 코스 API 연결. 그전까지는 앱을 다시 켜면 예시 코스로 돌아감
export function CourseProvider({ children }: { children: ReactNode }) {
  const [conditions, setConditions] = useState(SAMPLE_CONDITIONS);
  const [departure, setDeparture] = useState(SAMPLE_DEPARTURE);
  const [places, setPlaces] = useState(() => PLACES.filter(({ id }) => ADDED_PLACE_IDS.includes(id)));
  const [pinnedIds, setPinnedIds] = useState(SAMPLE_PINNED_IDS);

  const togglePlace = (place: Place) => {
    if (places.some(({ id }) => id === place.id)) {
      setPlaces(places.filter(({ id }) => id !== place.id));
      setPinnedIds(pinnedIds.filter((id) => id !== place.id));
    } else if (places.length < MAX_PLACES) {
      setPlaces([...places, place]);
    }
  };

  const movePlace = (index: number, step: -1 | 1) => {
    const next = [...places];
    [next[index], next[index + step]] = [next[index + step], next[index]];
    setPlaces(next);
  };

  const togglePin = (id: string) => setPinnedIds(toggleOption(pinnedIds, id, true));

  return (
    <CourseContext
      value={{
        conditions,
        setConditions,
        departure,
        setDeparture,
        places,
        togglePlace,
        movePlace,
        pinnedIds,
        togglePin,
      }}
    >
      {children}
    </CourseContext>
  );
}

export function useCourse() {
  const course = use(CourseContext);
  if (!course) throw new Error('useCourse는 CourseProvider 안에서만 쓸 수 있어요');
  return course;
}
