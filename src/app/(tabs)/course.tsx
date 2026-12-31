import { Image } from 'expo-image';
import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AddPlaceButton, Button, CoursePlaceItem, Header, PlaceInput, SectionTitle } from '@/components/common';
import { BudgetSummary } from '@/components/course/BudgetSummary';
import { COLORS } from '@/constants/colors';
import { TYPOGRAPHY } from '@/constants/typography';
import { MAX_PLACES, useCourse } from '@/contexts/CourseContext';
import { toPlacesParams } from '@/utils/courseConditions';
import { getStationLabel, sumPrices } from '@/utils/placeInfo';

// 홈의 예산 선택지 → 한도 (원). 10만원 이상은 한도 없음
const BUDGET_LIMITS: Record<string, number> = {
  '3만원 이하': 30000,
  '3~5만원': 50000,
  '5~8만원': 80000,
  '8~10만원': 100000,
};

// 피그마 04-1. 내 코스 · 담은 장소 및 순서 편집
export default function CourseScreen() {
  const { conditions, departure, setDeparture, places, togglePlace, movePlace, pinnedIds, togglePin } = useCourse();
  const { total, unknownCount } = sumPrices(places);
  const isCar = conditions.transport === 'car';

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
          <Text style={styles.count}>{places.length}</Text>
          <Text style={styles.max}>최대 {MAX_PLACES}개</Text>
        </View>
        <View style={styles.list}>
          {places.length === 0 && <Text style={styles.empty}>아직 담은 장소가 없어요</Text>}
          {places.map((place, index) => (
            <CoursePlaceItem
              key={place.id}
              order={index + 1}
              image={place.image}
              category={place.category}
              name={place.name}
              distance={getStationLabel(place, ' · ')}
              price={place.price}
              pinned={pinnedIds.includes(place.id)}
              onTogglePin={() => togglePin(place.id)}
              onMoveUp={index > 0 ? () => movePlace(index, -1) : undefined}
              onMoveDown={index < places.length - 1 ? () => movePlace(index, 1) : undefined}
              onDelete={() => togglePlace(place)}
              style={styles.item}
            />
          ))}
        </View>
        <AddPlaceButton
          count={places.length}
          max={MAX_PLACES}
          onPress={() => router.push({ pathname: '/places', params: toPlacesParams(conditions) })}
          style={styles.addButton}
        />

        <View style={styles.settings}>
          <Text accessibilityRole="header" style={styles.settingsTitle}>
            코스 설정
          </Text>
          <Text style={styles.departureLabel}>출발 위치</Text>
          <PlaceInput
            accessibilityLabel="출발 위치"
            placeholder="출발할 곳을 입력해 주세요"
            returnKeyType="done"
            value={departure}
            onChangeText={setDeparture}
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
            budget={BUDGET_LIMITS[conditions.budget]}
            style={styles.budget}
          />
          <Button
            icon={require('@/assets/icons/route.svg')}
            label="최적 경로 만들기"
            disabled={places.length === 0}
            onPress={() => router.push('/course-result')}
            style={styles.routeButton}
          />
          <Text style={styles.routeGuide}>영업시간과 이동 거리를 고려해 최적 순서로 정리해드려요.</Text>
        </View>
      </ScrollView>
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
  empty: { ...TYPOGRAPHY.b04.regular, marginTop: 40, marginBottom: 16, textAlign: 'center', color: COLORS.text.muted },
  addButton: { marginTop: 24, marginHorizontal: 28 },
  settings: {
    height: 416,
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
