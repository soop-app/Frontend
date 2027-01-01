import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { useCallback, useState } from 'react';
import { FlatList, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { Chip, Header, PlaceCard, SectionTitle, Toast } from '@/components/common';
import { CourseSummaryBar } from '@/components/places/CourseSummaryBar';
import { PlaceDetailSheet } from '@/components/places/PlaceDetailSheet';
import { PlacesStatus } from '@/components/places/PlacesStatus';
import { COLORS } from '@/constants/colors';
import { RADIUS } from '@/constants/spacing';
import { TYPOGRAPHY } from '@/constants/typography';
import { useAddToCart, useCart, useRemoveFromCart } from '@/hooks/useCart';
import { usePlace, useRecommendedPlaces, useSearchPlaces } from '@/hooks/usePlaces';
import type { Place } from '@/types/place.types';
import { formatDate, toDateString } from '@/utils/formatDate';
import { getStationLabel } from '@/utils/placeInfo';
import { toggleOption } from '@/utils/toggleOption';

/** 홈의 검색 조건. 전체 보기로 들어오면 비어 있고, 취향 맞춤 장소를 보여줌 */
export type PlacesParams = {
  region?: string;
  /** YYYY-MM-DD */
  date?: string;
  /** HH:mm */
  startTime?: string;
  endTime?: string;
  /** 예: 5~8만원 */
  budget?: string;
  transport?: 'walk' | 'car';
  /** 검색어 */
  q?: string;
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
  return categories.length === 0 || categories.includes(place.mainCategory);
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

// 취향 일치율이 이 값 이상이면 취향 추천 배지를 붙임
const RECOMMENDED_PERCENT = 50;
// 서버가 한 번에 주는 최대 개수
const LIMIT = 50;

const goBack = () => (router.canGoBack() ? router.back() : router.replace('/'));

// 피그마 03-1. 장소 탐색 · 검색 결과 (장소를 누르면 03-2 바텀 시트)
export default function PlacesScreen() {
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<PlacesParams>();
  const { region, startTime, endTime, budget, transport = 'walk', q, filters: initialFilters } = params;
  const date = params.date ?? toDateString(new Date());
  const [filters, setFilters] = useState<string[]>(() => initialFilters?.split(',').filter(Boolean) ?? []);
  const [sort, setSort] = useState<Sort>('recommended');
  const { data: cart } = useCart();
  const addedIds = cart?.items.map(({ place }) => place.id) ?? [];
  const add = useAddToCart();
  const remove = useRemoveFromCart();
  const [detail, setDetail] = useState<Place | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const hideToast = useCallback(() => setToast(null), []);

  // 분류 · 실내 필터와 정렬은 받아 둔 결과 안에서 처리해서 서버를 다시 부르지 않음
  const searching = region !== undefined && startTime !== undefined && endTime !== undefined;
  const search = useSearchPlaces(
    searching ? { region, q: q || undefined, date, startTime, endTime, transport, limit: LIMIT } : null,
  );
  const recommended = useRecommendedPlaces({ date, limit: LIMIT }, !searching);
  const query = searching ? search : recommended;
  const results = query.data ?? [];
  // 누른 장소를 먼저 보여주고, 상세를 받으면 바꿈
  const { data: loadedDetail, error: detailError } = usePlace(detail?.id, date);
  const places = sortPlaces(
    results.filter((place) => matches(place, filters)),
    sort,
  );
  const conditions = searching ? [q, formatDate(date), `${startTime} - ${endTime}`, budget].filter(Boolean) : [];
  const barBottom = Math.max(21, insets.bottom);

  const toggleAdd = (place: Place) => {
    const isAdded = addedIds.includes(place.id);
    setToast(null);
    add.reset();
    remove.reset();
    (isAdded ? remove : add).mutate(place.id, {
      onSuccess: () => setToast(isAdded ? null : '내 코스에 장소를 담았어요'),
      onError: (error) => setToast(error.message),
    });
  };

  const openDetail = (place: Place) => {
    add.reset(); // 다른 장소를 담다가 난 오류가 보이지 않게
    remove.reset();
    setDetail(place);
  };

  return (
    <SafeAreaView edges={['top']} style={styles.screen}>
      <Header
        title={region ? `${region} 데이트 장소` : '추천 데이트 장소'}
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
        ListEmptyComponent={
          <PlacesStatus
            loading={query.isFetching}
            error={query.error?.message}
            onRetry={query.refetch}
            emptyMessage="조건에 맞는 장소가 없어요"
            style={styles.status}
          />
        }
        ListHeaderComponent={
          <>
            <SectionTitle
              eyebrow="CURATED FOR YOU"
              title={
                <>
                  {region ? `${region}에서 발견한\n` : '취향에 맞춰 발견한\n'}
                  <Text style={styles.titleCount}>{query.data && `${results.length}개의 `}데이트 장소</Text>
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
              <Text style={styles.count}>{query.data ? `장소 ${places.length}개` : '장소'}</Text>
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
            recommended={item.matchPercent !== null && item.matchPercent >= RECOMMENDED_PERCENT}
            added={addedIds.includes(item.id)}
            onToggleAdd={() => toggleAdd(item)}
            onPress={() => openDetail(item)}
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
          place={loadedDetail ?? detail}
          notice={(add.error ?? remove.error ?? detailError)?.message}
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
  status: { marginTop: 40 },
  toast: { position: 'absolute' },
  courseBar: { position: 'absolute', left: 18, right: 18 },
});
