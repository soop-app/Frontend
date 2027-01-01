import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button, Toast } from '@/components/common';
import { formatPrice } from '@/components/common/PlaceCard';
import { RouteMap } from '@/components/course/RouteMap';
import { RouteTimeline } from '@/components/course/RouteTimeline';
import { PlaceDetailSheet } from '@/components/places/PlaceDetailSheet';
import { PlacesStatus } from '@/components/places/PlacesStatus';
import { COLORS } from '@/constants/colors';
import { TYPOGRAPHY } from '@/constants/typography';
import { useRemoveFromCart } from '@/hooks/useCart';
import { useOptimizedCourse, useSaveCourse, useSavedCourse } from '@/hooks/useCourses';
import { usePlace } from '@/hooks/usePlaces';
import { useConditionsStore } from '@/store/conditionsStore';
import type { Place } from '@/types/place.types';
import { toOptimizeParams } from '@/utils/courseConditions';
import { formatDate } from '@/utils/formatDate';
import { openMapUrl } from '@/utils/openMap';

// 214 → 3시간 34분
const formatDuration = (minutes: number) =>
  [
    [Math.floor(minutes / 60), '시간'],
    [minutes % 60, '분'],
  ]
    .filter(([value]) => value !== 0)
    .map((parts) => parts.join(''))
    .join(' ') || '0분';

const goBack = () => (router.canGoBack() ? router.back() : router.replace('/course'));

// 피그마 04-2. 내 코스 · 완성된 데이트 코스. id를 넘기면 저장한 코스를 보여줌 (홈 · 05-6)
export default function CourseResultScreen() {
  const insets = useSafeAreaInsets();
  const conditions = useConditionsStore((state) => state.conditions);
  const { id: savedId } = useLocalSearchParams<{ id?: string }>();
  const optimized = useOptimizedCourse(!savedId && conditions ? toOptimizeParams(conditions) : null);
  const saved = useSavedCourse(savedId);
  const query = savedId ? saved : optimized;
  const course = query.data;
  const region = savedId ? saved.data?.region : conditions?.region;
  const { mutate: saveCourse, isPending: saving } = useSaveCourse();
  const { mutate: remove } = useRemoveFromCart();
  const [detail, setDetail] = useState<Place | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const hideToast = () => setToast(null); // React Compiler가 기억해 줌
  // 완성된 코스에는 소개 · 영업시간이 없어서 상세를 받아 채움
  const { data: loadedDetail } = usePlace(detail?.id, course?.date ?? '');

  const recalculate = async () => {
    const { error } = await query.refetch();
    setToast(error ? error.message : '경로를 다시 계산했어요');
  };

  const save = () => {
    if (!optimized.data) return;
    saveCourse(
      { draftId: optimized.data.draftId, region: conditions?.region },
      {
        onSuccess: () => setToast('데이트 코스를 저장했어요'),
        onError: (error) => setToast(error.message),
      },
    );
  };

  const removeFromCourse = (place: Place) => {
    setDetail(null);
    remove(place.id, {
      onSuccess: ({ items }) => (items.length > 0 ? recalculate() : goBack()),
      onError: (error) => setToast(error.message),
    });
  };

  return (
    <View style={styles.screen}>
      <StatusBar style="light" />
      <View style={[styles.header, { height: 68 + insets.top, paddingTop: 24 + insets.top }]}>
        <HeaderButton icon={require('@/assets/icons/chevron-left.svg')} label="뒤로 가기" onPress={goBack} />
        <Text accessibilityRole="header" style={styles.headerTitle}>
          완성된 코스
        </Text>
        <HeaderButton icon={require('@/assets/icons/close.svg')} label="닫기" onPress={() => router.dismissTo('/')} />
        <View style={styles.headerDivider} />
      </View>

      {course ? (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: Math.max(34, insets.bottom) }}
        >
          {/* 위로 당겼을 때 헤더와 배너 사이가 끊겨 보이지 않게 */}
          <View style={styles.overscroll} />
          <View style={styles.banner}>
            <Text style={styles.bannerEyebrow}>YOUR PERFECT DAY</Text>
            <Text style={styles.bannerTitle}>
              {'우리만의 데이트 코스\n'}
              <Text style={styles.bannerAccent}>완성!</Text>
            </Text>
            <Text style={styles.bannerDate}>
              {[formatDate(course.date), region, `${course.stops.length}곳`].filter(Boolean).join(' · ')}
            </Text>
            <View style={styles.stats}>
              <Stat label="총 소요시간" value={formatDuration(course.totalMinutes)} style={styles.firstStat} />
              <View style={styles.statDivider} />
              <Stat label="이동시간" value={formatDuration(course.travelMinutes)} style={styles.secondStat} />
              <View style={styles.statDivider} />
              <Stat
                label={course.unknownPriceCount > 0 ? `예상 비용 (${course.unknownPriceCount}곳 미확인)` : '예상 비용'}
                value={`${formatPrice(course.cost)}원`}
                style={styles.thirdStat}
              />
            </View>
          </View>

          <RouteMap places={course.stops.map(({ place }) => place)} onPressZoom={() => setToast('준비 중인 메뉴에요')} style={styles.map} />

          <View style={styles.sectionHeader}>
            <View style={styles.sectionTexts}>
              <Text style={styles.eyebrow}>OPTIMIZED ROUTE</Text>
              <Text accessibilityRole="header" style={styles.sectionTitle}>
                오늘의 일정
              </Text>
            </View>
            {!savedId && (
              <Pressable
                accessibilityRole="button"
                hitSlop={8}
                disabled={query.isFetching}
                onPress={recalculate}
                style={({ pressed }) => [styles.recalculate, (pressed || query.isFetching) && styles.pressed]}
              >
                <Image
                  source={require('@/assets/icons/route.svg')}
                  tintColor={COLORS.brand.primary}
                  style={styles.recalculateIcon}
                />
                <Text style={styles.recalculateLabel}>다시 계산</Text>
              </Pressable>
            )}
          </View>
          <RouteTimeline
            departure={course.departure}
            departAt={course.departAt}
            stops={course.stops}
            transport={course.transport}
            onPressMenu={setDetail}
            style={styles.timeline}
          />

          {course.notices.length > 0 && (
            <View style={styles.notices}>
              {course.notices.map((notice) => (
                <Text key={notice} style={styles.notice}>
                  · {notice}
                </Text>
              ))}
            </View>
          )}

          <View style={styles.buttons}>
            <Button
              tone="secondary"
              icon={require('@/assets/icons/map.svg')}
              label="지도 앱으로 길찾기"
              onPress={() => openMapUrl(course.directionsUrl)}
            />
            {!savedId && (
              <Button
                icon={require('@/assets/icons/bookmark.svg')}
                label="코스 저장하기"
                disabled={saving || query.isFetching}
                onPress={save}
              />
            )}
          </View>
        </ScrollView>
      ) : (
        <PlacesStatus
          loading={query.isFetching}
          error={query.error?.message}
          onRetry={query.refetch}
          emptyMessage="홈에서 날짜와 시간을 먼저 골라 주세요"
          style={styles.status}
        />
      )}

      {toast !== null && (
        <Toast message={toast} onHide={hideToast} style={[styles.toast, { bottom: Math.max(34, insets.bottom) }]} />
      )}
      {detail && (
        <PlaceDetailSheet
          key={detail.id}
          place={loadedDetail ?? detail}
          added
          onToggleAdd={savedId ? undefined : () => removeFromCourse(detail)}
          onClose={() => setDetail(null)}
        />
      )}
    </View>
  );
}

type HeaderButtonProps = { icon: number; label: string; onPress: () => void };

function HeaderButton({ icon, label, onPress }: HeaderButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      hitSlop={12}
      onPress={onPress}
      style={({ pressed }) => pressed && styles.pressed}
    >
      <Image source={icon} tintColor={COLORS.surface.white} style={styles.headerIcon} />
    </Pressable>
  );
}

type StatProps = { label: string; value: string; style?: StyleProp<ViewStyle> };

function Stat({ label, value, style }: StatProps) {
  return (
    <View style={[styles.stat, style]}>
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={styles.statValue} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.8}>
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.surface.canvas },
  header: {
    paddingLeft: 22,
    paddingRight: 26,
    backgroundColor: COLORS.brand.primary,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  headerTitle: { ...TYPOGRAPHY.b01.bold, lineHeight: 20, color: COLORS.surface.white },
  headerIcon: { width: 20, height: 20 },
  headerDivider: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 1,
    opacity: 0.35,
    backgroundColor: COLORS.surface.white,
  },
  pressed: { opacity: 0.6 },
  overscroll: { position: 'absolute', top: -600, left: 0, right: 0, height: 600, backgroundColor: COLORS.brand.primary },
  banner: {
    height: 272,
    paddingTop: 32,
    paddingHorizontal: 22,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    backgroundColor: COLORS.brand.primary,
  },
  bannerEyebrow: { ...TYPOGRAPHY.cap02BoldTracking2, lineHeight: 12, color: COLORS.surface.white },
  bannerTitle: { ...TYPOGRAPHY.h03.extraBold, lineHeight: 41, marginTop: 12, color: COLORS.surface.white },
  bannerAccent: { color: COLORS.course.accent },
  bannerDate: { ...TYPOGRAPHY.b05.regular, lineHeight: 15, marginTop: 10, color: COLORS.surface.white },
  stats: {
    height: 62,
    marginTop: 20,
    borderRadius: 17,
    backgroundColor: COLORS.course.stats,
    flexDirection: 'row',
    alignItems: 'center',
  },
  stat: { gap: 8 },
  firstStat: { flex: 101, marginLeft: 20 },
  secondStat: { flex: 101, marginLeft: 11 },
  thirdStat: { flex: 112, marginLeft: 11 },
  statDivider: { width: 1, height: 33, backgroundColor: COLORS.course.statDivider },
  statLabel: { ...TYPOGRAPHY.cap03.regular, lineHeight: 11, color: COLORS.course.statLabel },
  statValue: { ...TYPOGRAPHY.b04.bold, lineHeight: 16, color: COLORS.surface.white },
  map: { marginTop: 17, marginHorizontal: 16 },
  sectionHeader: { marginTop: 30, marginLeft: 22, marginRight: 18, flexDirection: 'row' },
  sectionTexts: { flex: 1, gap: 16 },
  eyebrow: { ...TYPOGRAPHY.cap02BoldTracking2, lineHeight: 12, color: COLORS.brand.strong },
  sectionTitle: { ...TYPOGRAPHY.h06.extraBold, lineHeight: 30, color: COLORS.text.primary },
  recalculate: {
    height: 34,
    marginTop: 9,
    paddingLeft: 8,
    paddingRight: 11,
    borderRadius: 12,
    backgroundColor: COLORS.brand.soft,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  recalculateIcon: { width: 13, height: 13 },
  recalculateLabel: { ...TYPOGRAPHY.cap02.regular, lineHeight: 12, color: COLORS.brand.strong },
  timeline: { marginTop: 22 },
  notices: { marginTop: 24, marginHorizontal: 28, gap: 6 },
  notice: { ...TYPOGRAPHY.cap01.regular, lineHeight: 18, color: COLORS.text.muted },
  status: { flex: 1 },
  buttons: { marginTop: 36, marginHorizontal: 28, gap: 12 },
  toast: { position: 'absolute' },
});
