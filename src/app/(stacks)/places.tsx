import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { useCallback, useState } from 'react';
import { FlatList, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { Chip, Header, PlaceCard, SectionTitle, Toast } from '@/components/common';
import { CourseSummaryBar } from '@/components/places/CourseSummaryBar';
import { PlaceDetailSheet } from '@/components/places/PlaceDetailSheet';
import { COLORS } from '@/constants/colors';
import { RADIUS } from '@/constants/spacing';
import { TYPOGRAPHY } from '@/constants/typography';
import { MAX_PLACES, useCourse } from '@/contexts/CourseContext';
import { PLACES } from '@/mocks/places';
import type { Place } from '@/types/place.types';
import { getStationLabel } from '@/utils/placeInfo';
import { toggleOption } from '@/utils/toggleOption';

/** 홈의 검색 조건. 전체 보기로 들어오면 비어 있음 */
export type PlacesParams = {
  region?: string;
  /** 검색 조건 요약 (예: 11월 14일, 13:00 - 19:00, 5~8만원) */
  date?: string;
  time?: string;
  budget?: string;
  /** 쉼표로 이은 상세 필터 (예: 카페,전시) */
  filters?: string;
};

const INDOOR = '실내';
const FILTERS = ['카페', '식당', '전시', '영화', '체험', INDOOR];

const SORTS = [
  { key: 'recommended', label: '추천순' },
  { key: 'near', label: '가까운순' },
  { key: 'price', label: '가격순' },
] as const;
type Sort = (typeof SORTS)[number]['key'];

// 분류는 고른 것 중 하나라도 맞으면, 실내는 추가로 맞아야 보임
const matches = (place: Place, filters: string[]) => {
  const categories = filters.filter((filter) => filter !== INDOOR);
  if (filters.includes(INDOOR) && !place.indoor) return false;
  return categories.length === 0 || categories.includes(place.category);
};

const sortPlaces = (places: Place[], sort: Sort) => {
  // 거리나 가격을 모르는 장소는 맨 뒤로
  const last = Number.MAX_SAFE_INTEGER;
  if (sort === 'near') {
    return [...places].sort(
      (a, b) => (a.nearestStation?.walkMinutes ?? last) - (b.nearestStation?.walkMinutes ?? last),
    );
  }
  if (sort === 'price') return [...places].sort((a, b) => (a.price ?? last) - (b.price ?? last));
  return places;
};

const goBack = () => (router.canGoBack() ? router.back() : router.replace('/'));

// 피그마 03-1. 장소 탐색 · 검색 결과 (장소를 누르면 03-2 바텀 시트)
export default function PlacesScreen() {
  const insets = useSafeAreaInsets();
  const { region = '성수동', date, time, budget, filters: initialFilters } = useLocalSearchParams<PlacesParams>();
  const [filters, setFilters] = useState<string[]>(() => initialFilters?.split(',').filter(Boolean) ?? []);
  const [sort, setSort] = useState<Sort>('recommended');
  const { places: addedPlaces, togglePlace } = useCourse();
  const addedIds = addedPlaces.map(({ id }) => id);
  const [detail, setDetail] = useState<Place | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const hideToast = useCallback(() => setToast(null), []);

  // TODO: 장소 검색 API 연결
  const results = PLACES.filter((place) => place.region === region);
  const places = sortPlaces(
    results.filter((place) => matches(place, filters)),
    sort,
  );
  const conditions = [date, time, budget].filter(Boolean);
  const barBottom = Math.max(21, insets.bottom);

  const toggleAdd = (place: Place) => {
    const isAdded = addedIds.includes(place.id);
    if (!isAdded && addedIds.length >= MAX_PLACES) {
      setToast(`장소는 최대 ${MAX_PLACES}개까지 담을 수 있어요`);
      return;
    }
    setToast(isAdded ? null : '내 코스에 장소를 담았어요');
    togglePlace(place);
  };

  return (
    <SafeAreaView edges={['top']} style={styles.screen}>
      <Header
        title={`${region} 데이트 장소`}
        onBack={goBack}
        right={
          <Pressable accessibilityRole="button" accessibilityLabel="검색 조건 바꾸기" hitSlop={12} onPress={goBack}>
            <Image source={require('@/assets/icons/sliders.svg')} style={styles.sliders} />
          </Pressable>
        }
      />

      <FlatList
        data={places}
        keyExtractor={(place) => place.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: addedIds.length > 0 ? barBottom + 64 + 27 : barBottom }}
        ItemSeparatorComponent={Separator}
        ListEmptyComponent={<Text style={styles.empty}>조건에 맞는 장소가 없어요</Text>}
        ListHeaderComponent={
          <>
            <SectionTitle
              eyebrow="CURATED FOR YOU"
              title={
                <>
                  {`${region}에서 발견한\n`}
                  <Text style={styles.titleCount}>{results.length}개의 데이트 장소</Text>
                </>
              }
              style={styles.title}
            />
            {conditions.length > 0 && (
              <View style={styles.conditions}>
                <Text style={styles.conditionsText} numberOfLines={1}>
                  {conditions.join('\u00a0\u00a0\u00a0·\u00a0\u00a0\u00a0')}
                </Text>
              </View>
            )}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.filters}
              contentContainerStyle={styles.filtersContent}
            >
              <Chip label="전체" selected={filters.length === 0} onPress={() => setFilters([])} />
              {FILTERS.map((filter) => (
                <Chip
                  key={filter}
                  label={filter}
                  selected={filters.includes(filter)}
                  onPress={() => setFilters(toggleOption(filters, filter, true))}
                />
              ))}
            </ScrollView>
            <View style={styles.listHeader}>
              <Text style={styles.count}>장소 {places.length}개</Text>
              <View accessibilityRole="radiogroup" style={styles.sorts}>
                {SORTS.map(({ key, label }) => (
                  <Pressable
                    key={key}
                    accessibilityRole="radio"
                    aria-checked={key === sort}
                    hitSlop={{ top: 14, bottom: 14, left: 7, right: 7 }}
                    onPress={() => setSort(key)}
                  >
                    <Text style={[styles.sort, key === sort && styles.sortSelected]}>{label}</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          </>
        }
        renderItem={({ item }) => (
          <PlaceCard
            image={item.image}
            category={item.category}
            name={item.name}
            description={item.description}
            distance={getStationLabel(item)}
            hours={item.hours}
            price={item.price}
            recommended={item.recommended}
            added={addedIds.includes(item.id)}
            onToggleAdd={() => toggleAdd(item)}
            onPress={() => setDetail(item)}
            style={styles.card}
          />
        )}
      />

      {toast !== null && (
        <Toast
          message={toast}
          onHide={hideToast}
          style={[styles.toast, { bottom: barBottom + 64 + 16 }]}
        />
      )}
      {addedIds.length > 0 && (
        <CourseSummaryBar
          count={addedIds.length}
          onPress={() => router.dismissTo('/course')}
          style={[styles.courseBar, { bottom: barBottom }]}
        />
      )}
      {detail && (
        <PlaceDetailSheet
          key={detail.id}
          place={detail}
          added={addedIds.includes(detail.id)}
          onToggleAdd={() => toggleAdd(detail)}
          onClose={() => setDetail(null)}
        />
      )}
    </SafeAreaView>
  );
}

const Separator = () => <View style={styles.separator} />;

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.surface.canvas },
  sliders: { width: 20, height: 20 },
  title: { marginTop: 30, marginHorizontal: 18, gap: 16 },
  titleCount: { ...TYPOGRAPHY.h04.bold, color: COLORS.brand.strong },
  conditions: {
    height: 42,
    marginTop: 19,
    marginHorizontal: 18,
    paddingHorizontal: 14,
    borderRadius: RADIUS[15],
    backgroundColor: COLORS.surface.tinted,
    justifyContent: 'center',
  },
  conditionsText: { ...TYPOGRAPHY.cap02.regular, color: COLORS.text.muted },
  filters: { marginTop: 19 },
  filtersContent: { paddingHorizontal: 18, gap: 8 },
  listHeader: {
    marginTop: 28,
    marginBottom: 12,
    marginLeft: 18,
    marginRight: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  count: { ...TYPOGRAPHY.b05.bold, lineHeight: 15, color: COLORS.text.primary },
  sorts: { flexDirection: 'row', gap: 16 },
  sort: { ...TYPOGRAPHY.cap02.regular, lineHeight: 12, color: COLORS.text.muted },
  sortSelected: { color: COLORS.brand.primary },
  card: { marginHorizontal: 18 },
  separator: { height: 14 },
  empty: { ...TYPOGRAPHY.b04.regular, marginTop: 40, textAlign: 'center', color: COLORS.text.muted },
  toast: { position: 'absolute' },
  courseBar: { position: 'absolute', left: 18, right: 18 },
});
