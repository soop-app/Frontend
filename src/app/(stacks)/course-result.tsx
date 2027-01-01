import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button, Toast } from '@/components/common';
import { formatPrice } from '@/components/common/PlaceCard';
import { RouteMap } from '@/components/course/RouteMap';
import { RouteTimeline } from '@/components/course/RouteTimeline';
import { PlaceDetailSheet } from '@/components/places/PlaceDetailSheet';
import { COLORS } from '@/constants/colors';
import { TYPOGRAPHY } from '@/constants/typography';
import { useCourse } from '@/contexts/CourseContext';
import { useCart, useRemoveFromCart } from '@/hooks/useCart';
import { usePlace } from '@/hooks/usePlaces';
import { buildSampleRoute } from '@/mocks/course';
import type { Place } from '@/types/place.types';
import { formatDate } from '@/utils/formatDate';
import { openMap } from '@/utils/openMap';
import { sumPrices } from '@/utils/placeInfo';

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

// 피그마 04-2. 내 코스 · 완성된 데이트 코스
export default function CourseResultScreen() {
  const insets = useSafeAreaInsets();
  const { conditions } = useCourse();
  const { data: cart } = useCart();
  const places = cart?.items.map(({ place }) => place) ?? [];
  const { mutate: remove } = useRemoveFromCart();
  const [detail, setDetail] = useState<Place | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const hideToast = () => setToast(null); // React Compiler가 기억해 줌
  // 장바구니에는 소개 · 영업시간이 없어서 상세를 받아 채움
  const { data: loadedDetail } = usePlace(detail?.id, conditions.date);
  const showNotReady = () => setToast('준비 중인 메뉴에요');

  // TODO: 최적 경로 API 연결
  const stops = buildSampleRoute(places, conditions.start);
  const { total: totalPrice, unknownCount } = sumPrices(places);
  // 피그마와 같이 출발 위치에서 첫 장소까지는 빼고, 장소 사이의 이동만 더함
  const moving = stops.slice(1).reduce((sum, { moveMinutes }) => sum + moveMinutes, 0);
  const staying = stops.reduce((sum, { stayMinutes }) => sum + stayMinutes, 0);

  const removeFromCourse = (place: Place) => {
    setDetail(null);
    remove(place.id, { onError: (error) => setToast(error.message) });
    if (places.length === 1) goBack();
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
            {formatDate(conditions.date)} · {conditions.region} · {places.length}곳
          </Text>
          <View style={styles.stats}>
            <Stat label="총 소요시간" value={formatDuration(staying + moving)} style={styles.firstStat} />
            <View style={styles.statDivider} />
            <Stat label="이동시간" value={formatDuration(moving)} style={styles.secondStat} />
            <View style={styles.statDivider} />
            <Stat
              label={unknownCount > 0 ? `예상 비용 (${unknownCount}곳 미확인)` : '예상 비용'}
              value={`${formatPrice(totalPrice)}원`}
              style={styles.thirdStat}
            />
          </View>
        </View>

        <RouteMap places={places} onPressZoom={showNotReady} style={styles.map} />

        <View style={styles.sectionHeader}>
          <View style={styles.sectionTexts}>
            <Text style={styles.eyebrow}>OPTIMIZED ROUTE</Text>
            <Text accessibilityRole="header" style={styles.sectionTitle}>
              오늘의 일정
            </Text>
          </View>
          {/* TODO: 최적 경로 API를 연결하면 다시 계산 */}
          <Pressable
            accessibilityRole="button"
            hitSlop={8}
            onPress={showNotReady}
            style={({ pressed }) => [styles.recalculate, pressed && styles.pressed]}
          >
            <Image
              source={require('@/assets/icons/route.svg')}
              tintColor={COLORS.brand.primary}
              style={styles.recalculateIcon}
            />
            <Text style={styles.recalculateLabel}>다시 계산</Text>
          </Pressable>
        </View>
        <RouteTimeline
          departure={cart?.settings.start?.name ?? ''}
          start={conditions.start}
          stops={stops}
          transport={cart?.settings.transport ?? conditions.transport}
          onPressMenu={setDetail}
          style={styles.timeline}
        />

        <View style={styles.buttons}>
          {/* TODO: 장소 좌표가 생기면 전체 경로 길찾기로 바꿈. 지금은 첫 장소를 지도에서 검색 */}
          <Button
            tone="secondary"
            icon={require('@/assets/icons/map.svg')}
            label="지도 앱으로 길찾기"
            disabled={places.length === 0}
            onPress={() => openMap(places[0])}
          />
          {/* TODO: 코스 저장 API를 연결하면 저장한 데이트 코스(05-6)에도 추가 */}
          <Button
            icon={require('@/assets/icons/bookmark.svg')}
            label="코스 저장하기"
            disabled={places.length === 0}
            onPress={() => setToast('데이트 코스를 저장했어요')}
          />
        </View>
      </ScrollView>

      {toast !== null && (
        <Toast message={toast} onHide={hideToast} style={[styles.toast, { bottom: Math.max(34, insets.bottom) }]} />
      )}
      {detail && (
        <PlaceDetailSheet
          key={detail.id}
          place={loadedDetail ?? detail}
          added
          onToggleAdd={() => removeFromCourse(detail)}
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
  buttons: { marginTop: 36, marginHorizontal: 28, gap: 12 },
  toast: { position: 'absolute' },
});
