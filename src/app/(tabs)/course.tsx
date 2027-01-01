import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useCallback, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AddPlaceButton, Button, CoursePlaceItem, Header, SectionTitle, Toast } from '@/components/common';
import { BudgetSummary } from '@/components/course/BudgetSummary';
import { DepartureSearch } from '@/components/course/DepartureSearch';
import { PlacesStatus } from '@/components/places/PlacesStatus';
import { COLORS } from '@/constants/colors';
import { TYPOGRAPHY } from '@/constants/typography';
import { useCart, usePinCartItem, useRemoveFromCart, useReorderCart, useSaveCartSettings } from '@/hooks/useCart';
import { useConditionsStore } from '@/store/conditionsStore';
import { toPlacesParams } from '@/utils/courseConditions';
import { getStationLabel, sumPrices } from '@/utils/placeInfo';

// 피그마 04-1. 내 코스 · 담은 장소 및 순서 편집
export default function CourseScreen() {
  const conditions = useConditionsStore((state) => state.conditions);
  const cart = useCart();
  const { mutate: remove } = useRemoveFromCart();
  const { mutate: pin } = usePinCartItem();
  const { mutate: reorder } = useReorderCart();
  const { mutate: saveSettings } = useSaveCartSettings();
  const [toast, setToast] = useState<string | null>(null);
  const hideToast = useCallback(() => setToast(null), []);
  const onError = (error: Error) => setToast(error.message);

  const items = cart.data?.items ?? [];
  const max = cart.data?.max ?? 5;
  const settings = cart.data?.settings;
  const { total, unknownCount } = sumPrices(items.map(({ place }) => place));
  const isCar = settings?.transport === 'car';

  // index의 장소를 한 칸 위(-1)나 아래(1)로 옮김
  const move = (index: number, step: -1 | 1) => {
    const ids = items.map(({ place }) => place.id);
    [ids[index], ids[index + step]] = [ids[index + step], ids[index]];
    reorder(ids, { onError });
  };

  const makeCourse = () => {
    if (!settings?.start) setToast('출발 위치를 먼저 정해 주세요');
    else if (!conditions) setToast('홈에서 날짜와 시간을 먼저 골라 주세요');
    else router.push('/course-result');
  };

  return (
    <SafeAreaView edges={['top']} style={styles.screen}>
      <Header title="내 코스" />
      <ScrollView
        automaticallyAdjustKeyboardInsets
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <SectionTitle eyebrow="OUR DATE COURSE" title="우리의 데이트 코스" style={styles.title} />
        <Text style={styles.description}>가고 싶은 장소를 확인하고 순서를 바꿔보세요.</Text>

        <View style={styles.listHeader}>
          <Text style={styles.listLabel}>담은 장소</Text>
          <Text style={styles.count}>{items.length}</Text>
          <Text style={styles.max}>최대 {max}개</Text>
        </View>
        <View style={styles.list}>
          {items.length === 0 && (
            <PlacesStatus
              loading={cart.isPending}
              error={cart.error?.message}
              onRetry={cart.refetch}
              emptyMessage="아직 담은 장소가 없어요"
              style={styles.empty}
            />
          )}
          {items.map(({ place, pinned }, index) => (
            <CoursePlaceItem
              key={place.id}
              order={index + 1}
              image={place.image}
              category={place.category}
              name={place.name}
              distance={getStationLabel(place, ' · ')}
              price={place.price}
              pinned={pinned}
              onTogglePin={() => pin({ placeId: place.id, pinned: !pinned }, { onError })}
              onMoveUp={index > 0 ? () => move(index, -1) : undefined}
              onMoveDown={index < items.length - 1 ? () => move(index, 1) : undefined}
              onDelete={() => remove(place.id, { onError })}
              style={styles.item}
            />
          ))}
        </View>
        <AddPlaceButton
          count={items.length}
          max={max}
          onPress={() => router.push({ pathname: '/places', params: conditions ? toPlacesParams(conditions) : {} })}
          style={styles.addButton}
        />

        <View style={styles.settings}>
          <Text accessibilityRole="header" style={styles.settingsTitle}>
            코스 설정
          </Text>
          <Text style={styles.departureLabel}>출발 위치</Text>
          <DepartureSearch
            value={settings?.start?.name}
            onSelect={(start) => saveSettings({ start }, { onError })}
            style={styles.departure}
          />
          <View style={styles.transport}>
            <Text style={styles.transportLabel}>이동 수단</Text>
            <Image
              source={isCar ? require('@/assets/icons/car.svg') : require('@/assets/icons/walk.svg')}
              tintColor={COLORS.text.primary}
              style={styles.transportIcon}
            />
            <Text style={styles.transportValue}>{isCar ? '자동차' : '도보'}</Text>
          </View>
          <BudgetSummary
            total={total}
            unknownCount={unknownCount}
            budget={settings?.budgetMax ?? null}
            style={styles.budget}
          />
          <Button
            icon={require('@/assets/icons/route.svg')}
            label="최적 경로 만들기"
            disabled={items.length === 0}
            onPress={makeCourse}
            style={styles.routeButton}
          />
          <Text style={styles.routeGuide}>영업시간과 이동 거리를 고려해 최적 순서로 정리해드려요.</Text>
        </View>
      </ScrollView>
      {toast !== null && <Toast message={toast} onHide={hideToast} style={styles.toast} />}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.surface.canvas },
  content: { paddingTop: 29, paddingBottom: 24 },
  title: { marginHorizontal: 22, gap: 16 },
  description: {
    ...TYPOGRAPHY.b04.regular,
    lineHeight: 16,
    marginTop: 9,
    marginHorizontal: 22,
    color: COLORS.text.muted,
  },
  listHeader: { marginTop: 28, marginLeft: 22, marginRight: 19, flexDirection: 'row', alignItems: 'center' },
  listLabel: { ...TYPOGRAPHY.b04.bold, lineHeight: 16, color: COLORS.text.primary },
  count: { ...TYPOGRAPHY.b04.bold, flex: 1, lineHeight: 16, marginLeft: 11, color: COLORS.brand.primary },
  max: { ...TYPOGRAPHY.cap02.regular, lineHeight: 12, color: COLORS.text.muted },
  list: { marginTop: 13, marginLeft: 20, marginRight: 22, borderTopWidth: 1, borderTopColor: COLORS.border.subtle },
  item: { height: 141, borderBottomWidth: 1, borderBottomColor: COLORS.border.subtle },
  empty: { marginTop: 40, marginBottom: 16 },
  toast: { position: 'absolute', bottom: 24 },
  addButton: { marginTop: 24, marginHorizontal: 28 },
  settings: {
    minHeight: 416, // 출발 위치 검색 결과가 나오면 늘어남
    paddingBottom: 16,
    marginTop: 24,
    marginLeft: 17,
    marginRight: 19,
    paddingTop: 24,
    paddingHorizontal: 19,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: COLORS.border.default,
    backgroundColor: COLORS.surface.white,
  },
  settingsTitle: { ...TYPOGRAPHY.h09.extraBold, lineHeight: 26, color: COLORS.text.primary },
  departureLabel: { ...TYPOGRAPHY.cap01.regular, lineHeight: 14, marginTop: 19, color: COLORS.text.muted },
  departure: { marginTop: 10 },
  transport: { height: 17, marginTop: 23, flexDirection: 'row', alignItems: 'center' },
  transportLabel: { ...TYPOGRAPHY.cap01.regular, flex: 1, lineHeight: 14, color: COLORS.text.muted },
  transportIcon: { width: 17, height: 17 },
  transportValue: { ...TYPOGRAPHY.b04.medium, lineHeight: 16, marginLeft: 6, color: COLORS.text.primary },
  budget: { marginTop: 22 },
  routeButton: { marginTop: 20, marginHorizontal: -10 },
  routeGuide: {
    ...TYPOGRAPHY.cap03.regular,
    lineHeight: 11,
    marginTop: 16,
    marginLeft: 15,
    color: COLORS.text.muted,
  },
});
